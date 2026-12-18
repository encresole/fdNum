import app from './app';
import { startFeeds } from './services/content';

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw Error('PORT invalide');
app.listen(port, () => {
  console.log('FDNum sur le port', port);
  startFeeds();
});
