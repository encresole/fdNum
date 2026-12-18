import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { refreshFeeds } from './rss';

export interface Reference {
  kind: string;
  theme: string;
  title: string;
  detail?: string;
  url?: string;
}

export interface Course {
  title: string;
  institution: string;
  region: string;
  level: string;
  url?: string;
}

export interface Researcher {
  id: string;
  name: string;
  role: string;
  institution: string;
  units: string[];
  international: boolean;
  topics: string[];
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
  category: string;
  title: string;
  description: string;
  date: string;
  place: string;
}

export interface ContentProvider {
  getReferences(): Promise<Reference[]>;
  getCourses(): Promise<Course[]>;
  getResearchers(): Promise<Researcher[]>;
  getNews(): Promise<NewsArticle[]>;
  getEvents(): Promise<Event[]>;
}

const demo = JSON.parse(
  readFileSync(join(__dirname, '../../data/demo.json'), 'utf8'),
);
let articles: NewsArticle[] = demo.news;
const records: Omit<Researcher, 'name' | 'role'>[] = JSON.parse(
  readFileSync(join(__dirname, '../../data/chercheurs.json'), 'utf8'),
);
const identities: Record<string, { name: string; role: string }> =
  process.env.DIRECTORY_PREVIEW === '1'
    ? JSON.parse(
        readFileSync(join(__dirname, '../../private/identities.json'), 'utf8'),
      )
    : {};
const researchers = records.map((record) => {
  const identity = identities[record.id];
  return {
    ...record,
    name: identity?.name || 'Profil ' + record.id,
    role: identity?.role || '',
  };
});
const courses: Course[] = JSON.parse(
  readFileSync(join(__dirname, '../../data/formations.json'), 'utf8'),
);
const references: Reference[] = JSON.parse(
  readFileSync(join(__dirname, '../../data/references.json'), 'utf8'),
);
for (const item of [...courses, ...references]) {
  if (!item.url) continue;
  const link = new URL(item.url);
  if (link.protocol !== 'https:' || link.username || link.password)
    throw new Error('Lien de catalogue non autorisé');
}
export const regions: { name: string; path: string; x: number; y: number }[] =
  JSON.parse(readFileSync(join(__dirname, '../../data/regions.json'), 'utf8'));

export const content: ContentProvider = {
  async getReferences() {
    return references;
  },
  async getCourses() {
    return courses;
  },
  async getResearchers() {
    return researchers;
  },
  async getNews() {
    return articles;
  },
  async getEvents() {
    return demo.events
      .filter((e: Event) => e.date >= new Date().toISOString().slice(0, 10))
      .sort((a: Event, b: Event) => a.date.localeCompare(b.date));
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
