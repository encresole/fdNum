import { Router } from 'express';
import { content, regions } from '../services/content';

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
pages.get('/formations', async (req, res) => {
  const all = await content.getCourses();
  const levels = ['DU', 'M1', 'M2'];
  const areas = [
    ...new Set([...regions.map((r) => r.name), ...all.map((c) => c.region)]),
  ].sort();
  const { q = '', level = '', region = '' } = req.query;
  if (
    typeof q !== 'string' ||
    q.length > 80 ||
    typeof level !== 'string' ||
    (level && !levels.includes(level)) ||
    typeof region !== 'string' ||
    (region && !areas.includes(region))
  ) {
    res
      .status(400)
      .render('layout', { page: 'error', title: 'Filtres incorrects' });
    return;
  }
  const term = normalize(q.trim());
  const matches = all.filter(
    (c) =>
      (!level || c.level === level) &&
      normalize(c.title + ' ' + c.institution).includes(term),
  );
  const map = regions.map((r) => ({
    ...r,
    count: matches.filter((c) => c.region === r.name).length,
    href:
      '/formations?' +
      new URLSearchParams({ q, level, region: r.name }) +
      '#resultats',
  }));
  const courses = matches.filter((c) => !region || region === c.region);
  res.render('layout', {
    page: 'formations',
    title: 'Formations en droit du numérique',
    courses,
    map,
    levels,
    areas,
    level,
    region,
    q,
  });
});
pages.get('/actualites', async (_, res) => {
  res.render('layout', {
    page: 'news',
    title: 'Actualités',
    news: await content.getNews(),
  });
});
pages.get('/evenements', async (req, res) => {
  const categories = [
    'Rencontres',
    'Soutenances',
    'Appels à projets',
    'Appels à communications',
    'Recrutement',
  ];
  const { category = '' } = req.query;
  if (
    typeof category !== 'string' ||
    (category && !categories.includes(category))
  ) {
    res
      .status(400)
      .render('layout', { page: 'error', title: 'Catégorie inconnue' });
    return;
  }
  res.render('layout', {
    page: 'events',
    title: 'Agenda scientifique',
    category,
    categories,
    events: (await content.getEvents()).filter(
      (event) => !category || event.category === category,
    ),
  });
});
pages.get(['/ressources', '/bibliographie'], async (req, res) => {
  const books = req.path.toLowerCase().startsWith('/bibliographie');
  const kinds = books
    ? ['Ouvrages', 'Thèses']
    : ['France', 'Union européenne', 'Revues'];
  const all = (await content.getReferences()).filter((r) =>
    kinds.includes(r.kind),
  );
  const themes = [...new Set(all.map((r) => r.theme))];
  const { q = '', kind = '', theme = '' } = req.query;
  if (
    typeof q !== 'string' ||
    q.length > 80 ||
    typeof kind !== 'string' ||
    (kind && !kinds.includes(kind)) ||
    typeof theme !== 'string' ||
    (theme && !themes.includes(theme))
  ) {
    res
      .status(400)
      .render('layout', { page: 'error', title: 'Filtres incorrects' });
    return;
  }
  const term = normalize(q.trim());
  const references = all.filter(
    (r) =>
      (!kind || r.kind === kind) &&
      (!theme || r.theme === theme) &&
      normalize([r.title, r.detail, r.theme].join(' ')).includes(term),
  );
  res.render('layout', {
    page: 'ressources',
    title: books ? 'Bibliographie' : 'Veille juridique',
    books,
    kinds,
    themes,
    q,
    kind,
    theme,
    references,
  });
});
for (const [page, title] of Object.entries({
  federation: 'La Fédération',
  recherche: 'Recherche',
  contact: 'Contact et adhésion',
})) {
  pages.get('/' + page, async (_, res) => {
    const topics =
      page === 'federation'
        ? [
            ...new Set(
              (await content.getResearchers()).flatMap((m) => m.topics),
            ),
          ].sort()
        : [];
    res.render('layout', { page, title, topics });
  });
}
pages.get(['/annuaire', '/structures'], async (req, res) => {
  const all = await content.getResearchers();
  const topics = [...new Set(all.flatMap((m) => m.topics))].sort();
  const institutions = [...new Set(all.map((m) => m.institution))].sort();
  const units = [...new Set(all.flatMap((m) => m.units))].sort();
  if (req.path.toLowerCase().startsWith('/structures')) {
    res.render('layout', {
      page: 'structures',
      title: 'Établissements et laboratoires',
      institutions,
      units,
    });
    return;
  }
  const {
    q = '',
    topic = '',
    sort = 'asc',
    institution = '',
    unit = '',
    scope = 'all',
  } = req.query;
  if (
    typeof q !== 'string' ||
    q.length > 80 ||
    typeof topic !== 'string' ||
    (topic && !topics.includes(topic)) ||
    typeof institution !== 'string' ||
    (institution && !institutions.includes(institution)) ||
    typeof unit !== 'string' ||
    (unit && !units.includes(unit)) ||
    (scope !== 'france' && scope !== 'all' && scope !== 'international') ||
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
        (!topic || m.topics.includes(topic)) &&
        (!institution || institution === m.institution) &&
        (!unit || m.units.includes(unit)) &&
        (scope === 'all' || m.international === (scope === 'international')) &&
        normalize(
          [
            m.id,
            m.firstName,
            m.lastName,
            m.role,
            m.institution,
            ...m.units,
            ...m.topics,
            m.bio,
            m.lastName,
            m.firstName,
          ].join(' '),
        ).includes(query),
    )
    .sort(
      (a, b) =>
        (a.lastName.localeCompare(b.lastName, 'fr') ||
          a.firstName.localeCompare(b.firstName, 'fr')) *
        (sort === 'desc' ? -1 : 1),
    );
  res.render('layout', {
    page: 'directory',
    title: 'Annuaire des chercheurs',
    institution,
    institutions,
    unit,
    units,
    scope,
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
  const title = [member.firstName, member.lastName].filter(Boolean).join(' ');
  res.render('layout', { page: 'member', title, member });
});
