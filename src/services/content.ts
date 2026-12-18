import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { refreshFeeds } from './rss';

export interface Researcher {
  id: string;
  name: string;
  role: string;
  city: string;
  topic: string;
  bio: string;
}

export interface NewsArticle {
  title: string;
  description: string;
  date: string;
  source: string;
  url?: string;
  category: string;
  image?: string;
  demo: boolean;
}

export interface Event {
  title: string;
  description: string;
  date: string;
  place: string;
}

export interface ContentProvider {
  getResearchers(): Promise<Researcher[]>;
  getNews(): Promise<NewsArticle[]>;
  getEvents(): Promise<Event[]>;
}

const demo = JSON.parse(
  readFileSync(join(__dirname, '../../data/demo.json'), 'utf8'),
);
let articles: NewsArticle[] = demo.news;

export const content: ContentProvider = {
  async getResearchers() {
    return demo.researchers;
  },
  async getNews() {
    return articles;
  },
  async getEvents() {
    return demo.events;
  },
};

export function startFeeds() {
  const sources = process.env.RSS_URLS?.split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (!sources?.length) return;
  const minutes = Number(process.env.RSS_INTERVAL_MINUTES || 60);
  if (!Number.isInteger(minutes) || minutes < 5 || minutes > 1440)
    throw new Error('RSS_INTERVAL_MINUTES doit être compris entre 5 et 1440');
  const cache = new Map<string, NewsArticle[]>();
  async function update() {
    const next = await refreshFeeds(sources!, cache);
    if (next.length) articles = next;
    setTimeout(update, minutes * 60_000).unref();
  }
  void update();
}
