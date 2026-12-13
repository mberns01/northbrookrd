import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export type Page = {
  pageNumber: number;
  path: string;
  pageType: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  body: string;
};

const DIR = path.join(process.cwd(), 'content', 'pages');
const SLUG_MAP: Record<string, string> = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'content', 'slug-map.json'), 'utf8'),
);

let cache: Page[] | null = null;

export function getAllPages(): Page[] {
  if (cache) return cache;
  cache = fs
    .readdirSync(DIR)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), 'utf8'));
      return { ...(data as Omit<Page, 'body'>), body: content };
    })
    .sort((a, b) => a.pageNumber - b.pageNumber);
  return cache;
}

export function getPage(p: string): Page | undefined {
  return getAllPages().find(x => x.path === p);
}

const ALWAYS_LIVE = new Set(['/get-matched', '/rebate-calculator', '/about', '/']);

/** Rewrites a link from a draft to its live path. Returns null when the target page isn't published yet. */
export function resolveHref(href: string): string | null {
  if (!href.startsWith('/')) return href;
  const [p, hash] = href.split('#');
  const mapped = SLUG_MAP[p] ?? p;
  if (ALWAYS_LIVE.has(mapped) || getPage(mapped)) return hash ? `${mapped}#${hash}` : mapped;
  return null;
}
