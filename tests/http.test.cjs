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
  assert.match(await (await get('/annuaire?q=elise')).text(), /Élise Fabre/);
});
