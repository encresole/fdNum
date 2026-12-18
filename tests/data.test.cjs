const { test } = require('node:test');
const assert = require('node:assert/strict');
const { content } = require('../dist/services/content');
const { parseFeed, refreshFeeds } = require('../dist/services/rss');
const { linkedinTarget } = require('../dist/services/linkedin');

test('Données de démonstration', async () => {
  const members = await content.getResearchers();
  assert.equal(new Set(members.map((m) => m.id)).size, 103);
  for (const m of members) {
    assert.doesNotMatch(JSON.stringify(m), /@|à vérifier|pressenti/i);
    assert.ok(m.lastName.trim());
  }
  assert.equal(members.filter((m) => m.firstName).length, 102);
  const today = new Date().toISOString().slice(0, 10);
  assert.deepEqual(
    await content.getEvents(),
    require('../data/demo.json').events.filter((e) => e.date >= today),
  );
  assert.ok((await content.getNews()).every((n) => n.demo));
});

test('RSS : normalisation, dédoublonnage et conservation après panne', async (t) => {
  const xml =
    '<rss><channel><title>Veille</title><item><title>A &amp; B</title>' +
    '<link>https://example.org/a?utm_source=x</link><pubDate>2026-10-25</pubDate>' +
    '<description><![CDATA[<b>Texte</b>]]></description></item></channel></rss>';
  assert.throws(() => parseFeed('<!DOCTYPE rss>' + xml, 'test'));
  assert.throws(() => parseFeed(xml.replace('https:', 'javascript:'), 'test'));
  t.mock.method(
    global,
    'fetch',
    async (url) =>
      new Response(
        url.hostname === 'a.test' ? xml : xml.replace('10-25', '10-26'),
      ),
  );
  const cache = new Map();
  const sources = ['https://a.test', 'https://b.test'];
  const list = await refreshFeeds(sources, cache);
  assert.equal(list.length, 1);
  assert.equal(list[0].title, 'A & B');
  assert.equal(list[0].description, 'Texte');
  assert.equal(list[0].url, 'https://example.org/a');
  assert.equal(list[0].date, '2026-10-26');
  assert.equal(list[0].demo, false);
  global.fetch.mock.mockImplementation(
    async () => new Response('', { status: 503 }),
  );
  t.mock.method(console, 'warn', () => {});
  assert.deepEqual(await refreshFeeds(sources, cache), list);
});

test('LinkedIn : cible restreinte et sans suivi', () => {
  const base = 'https://www.linkedin.com/company/example';
  assert.equal(linkedinTarget(base + '?trk=x'), base);
  assert.equal(
    linkedinTarget('https://www.linkedin.com.evil.test/company/example'),
    undefined,
  );
  assert.equal(linkedinTarget('javascript:alert(1)'), undefined);
});
