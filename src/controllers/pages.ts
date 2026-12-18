import { Router } from 'express';
import { content } from '../services/content';

export const pages = Router();
const normalize = (value: string) =>
  value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
pages.get('/', async (_, res) => {
  res.render('layout', {
    page: 'home',
    title: 'Fédération Nationale du Droit du Numérique',
    news: (await content.getNews()).slice(0, 3),
    events: (await content.getEvents()).slice(0, 2),
    members: (await content.getResearchers()).slice(0, 2),
  });
});
pages.get('/actualites', async (_, res) => {
  res.render('layout', {
    page: 'news',
    title: 'Actualités',
    news: await content.getNews(),
  });
});
pages.get('/evenements', async (_, res) => {
  res.render('layout', {
    page: 'events',
    title: 'Événements',
    events: await content.getEvents(),
  });
});
for (const [page, title] of Object.entries({
  federation: 'La Fédération',
  ressources: 'Ressources',
  contact: 'Contact et adhésion',
})) {
  pages.get('/' + page, async (_, res) => {
    const topics =
      page === 'federation'
        ? [...new Set((await content.getResearchers()).map((m) => m.topic))]
        : [];
    res.render('layout', { page, title, topics });
  });
}
pages.get('/annuaire', async (req, res) => {
  const all = await content.getResearchers();
  const topics = [...new Set(all.map((m) => m.topic))].sort();
  const { q = '', topic = '', sort = 'asc' } = req.query;
  if (
    typeof q !== 'string' ||
    q.length > 80 ||
    typeof topic !== 'string' ||
    (topic && !topics.includes(topic)) ||
    (sort !== 'asc' && sort !== 'desc')
  ) {
    res
      .status(400)
      .render('layout', { page: 'error', title: 'Filtres incorrects' });
    return;
  }
  const query = normalize(q.trim());
  const members = all
    .filter(
      (m) =>
        (!topic || m.topic === topic) &&
        normalize([m.name, m.role, m.city, m.topic].join(' ')).includes(query),
    )
    .sort(
      (a, b) => a.name.localeCompare(b.name, 'fr') * (sort === 'desc' ? -1 : 1),
    );
  res.render('layout', {
    page: 'directory',
    title: 'Annuaire des membres',
    members,
    q,
    topic,
    sort,
    topics,
  });
});
pages.get('/annuaire/:id', async (req, res, next) => {
  const member = (await content.getResearchers()).find(
    (m) => m.id === req.params.id,
  );
  if (!member) return next();
  res.render('layout', { page: 'member', title: member.name, member });
});
