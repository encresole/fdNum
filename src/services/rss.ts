import { XMLParser } from 'fast-xml-parser';
import type { NewsArticle } from './content';

const parser = new XMLParser({ parseTagValue: false, ignoreAttributes: false });

function https(value: unknown) {
  if (typeof value !== 'string' || !URL.canParse(value)) return;
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) return;
  url.hash = '';
  for (const key of [...url.searchParams.keys()])
    if (/^utm_/i.test(key)) url.searchParams.delete(key);
  return url.href;
}

function plain(value: unknown) {
  return typeof value === 'string'
    ? value
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    : '';
}

export function parseFeed(xml: string, host: string): NewsArticle[] {
  if (/<!DOCTYPE/i.test(xml)) throw new Error('DTD interdite');
  const channel = parser.parse(xml, true)?.rss?.channel;
  if (!channel?.item) throw new Error('Flux RSS vide ou incompatible');
  const entries = Array.isArray(channel.item) ? channel.item : [channel.item];
  const articles: NewsArticle[] = [];
  for (const item of entries.slice(0, 100)) {
    const title = plain(item?.title);
    const url = https(item?.link);
    const time = Date.parse(plain(item?.pubDate));
    if (!title || !url || !Number.isFinite(time)) continue;
    const category = Array.isArray(item.category)
      ? item.category[0]
      : item.category;
    articles.push({
      title: title.slice(0, 180),
      url,
      description: plain(item.description).slice(0, 500),
      date: new Date(time).toISOString().slice(0, 10),
      source: plain(channel.title).slice(0, 100) || host,
      category: plain(category).slice(0, 60) || 'Veille',
      image: https(
        item['media:thumbnail']?.['@_url'] ?? item.enclosure?.['@_url'],
      ),
      demo: false,
    });
  }
  if (!articles.length) throw new Error('Aucun article valide');
  return articles;
}

async function download(source: string) {
  const url = new URL(source);
  if (url.protocol !== 'https:' || url.username || url.password)
    throw new Error('URL refusée');
  const response = await fetch(url, {
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok || !response.body) throw new Error('Flux inaccessible');
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > 2_000_000) throw new Error('Flux trop volumineux');
    chunks.push(chunk);
  }
  return parseFeed(Buffer.concat(chunks).toString('utf8'), url.hostname);
}

export async function refreshFeeds(
  sources: string[],
  cache: Map<string, NewsArticle[]>,
) {
  for (const [index, source] of sources.entries()) {
    try {
      cache.set(source, await download(source));
    } catch {
      console.warn('Lecture impossible du flux RSS numéro', index + 1);
    }
  }
  const unique = new Map<string, NewsArticle>();
  for (const articles of cache.values()) {
    for (const article of articles) {
      const key = article.url!;
      if ((unique.get(key)?.date ?? '') < article.date)
        unique.set(key, article);
    }
  }
  return [...unique.values()].sort((a, b) => b.date.localeCompare(a.date));
}
