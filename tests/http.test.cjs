const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../dist/app').default;

test('Pages publiques, erreurs, échappement et en-têtes', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  await require('node:events').once(server, 'listening');
  t.after(() => server.close());
  const get = (path) =>
    fetch('http://127.0.0.1:' + server.address().port + path);
  assert.deepEqual(await (await get('/health')).json(), { status: 'ok' });
  for (const [path, count] of [
    ['/ressources', 40],
    ['/ressources?kind=Revues', 10],
    ['/bibliographie', 138],
    ['/bibliographie?kind=Th%C3%A8ses', 45],
    ['/ressources?q=zzzzz', 0],
  ]) {
    const body = await (await get(path)).text();
    assert.equal(body.match(/class="reference"/g)?.length || 0, count, path);
    assert.doesNotMatch(body, /utm_source|href="http:/);
  }
  for (const path of [
    '/ressources?kind=Theses',
    '/bibliographie?theme=x',
    '/evenements?category=x',
  ]) {
    assert.equal((await get(path)).status, 400);
  }
  for (const [filters, count] of [
    ['', 99],
    ['level=DU', 11],
    ['level=M1', 48],
    ['level=M2', 40],
    ['region=Corse&level=M1', 1],
    ['q=zzzzzz', 0],
  ]) {
    const body = await (await get('/formations?' + filters)).text();
    assert.equal(body.match(/class="course"/g)?.length || 0, count, filters);
    assert.doesNotMatch(body, /mailto:|href="http:/);
  }
  assert.equal((await get('/formations?level=invalid')).status, 400);
  for (const path of [
    '/annuaire?sort=x',
    '/annuaire?topic=x',
    '/annuaire?q=a&q=b',
    '/annuaire?q=' + 'a'.repeat(81),
    '/annuaire/%FF',
  ]) {
    assert.equal((await get(path)).status, 400, path);
  }
  for (const path of [
    '/absent',
    '/.env',
    '/annuaire/inconnu',
    '/data/demo.json',
  ]) {
    const res = await get(path);
    assert.equal(res.status, 404);
    assert.match(await res.text(), /Page introuvable/);
  }
  const res = await get('/annuaire?q=%3Cscript%3E');
  assert.match(res.headers.get('content-security-policy'), /script-src 'self'/);
  assert.match(await res.text(), /&lt;script&gt;/);
  for (const [filters, count] of [
    ['', 103],
    ['scope=france', 95],
    ['q=julie%20traulle', 1],
    ['q=traulle%20julie', 1],
    ['scope=all', 103],
    ['scope=international', 8],
    ['unit=DANTE', 5],
    ['q=002&topic=Donn%C3%A9es%20personnelles', 1],
  ]) {
    const body = await (await get('/annuaire?' + filters)).text();
    assert.equal(body.match(/class="profile"/g)?.length, count, filters);
    if (filters.startsWith('q=traulle')) {
      assert.match(body, /href="\/annuaire\/101"/);
      assert.match(body, /Julie Traullé/);
    }
  }
  assert.equal((await get('/annuaire?unit=unknown')).status, 400);
});
