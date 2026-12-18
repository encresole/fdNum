import express, { ErrorRequestHandler } from 'express';
import helmet from 'helmet';
import { pages } from './controllers/pages';
import { linkedinUrl } from './services/linkedin';

const app = express();
app.set('view engine', 'ejs');
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        'upgrade-insecure-requests': null,
        'style-src': ["'self'"],
      },
    },
  }),
);
app.get('/health', (_, res) => {
  res.json({ status: 'ok' });
});
app.use(express.static('public', { maxAge: '1h' }));
for (const font of ['montserrat', 'lato']) {
  app.use(
    '/fonts',
    express.static('node_modules/@fontsource/' + font + '/files', {
      maxAge: '7d',
    }),
  );
}
const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : '';
const email = process.env.CONTACT_EMAIL;
Object.assign(app.locals, {
  origin,
  linkedinUrl,
  email:
    email && /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email) ? email : undefined,
  dateFr: (day: string) =>
    new Date(day).toLocaleDateString('fr-FR', {
      dateStyle: 'long',
      timeZone: 'UTC',
    }),
});
app.use((req, res, next) => {
  res.locals.path = req.path;
  next();
});
app.use(pages);
app.use((_, res) => {
  res
    .status(404)
    .render('layout', { page: 'error', title: 'Page introuvable' });
});
const handle: ErrorRequestHandler = (err, _, res, next) => {
  if (res.headersSent) return next(err);
  const bad = err instanceof URIError;
  if (!bad) console.error(err);
  res
    .status(bad ? 400 : 500)
    .render('layout', {
      page: 'error',
      title: bad ? 'Adresse incorrecte' : 'Erreur du serveur',
    });
};
app.use(handle);
export default app;
