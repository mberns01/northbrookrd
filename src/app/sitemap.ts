import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { getAllPages } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const extra = ['/', '/about', '/get-matched', '/rebate-calculator'];
  return [...extra, ...getAllPages().map(p => p.path)].map(p => ({ url: `${SITE.url}${p === '/' ? '' : p}` }));
}
