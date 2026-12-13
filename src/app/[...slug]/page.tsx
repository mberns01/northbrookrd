import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Markdown } from '@/components/Markdown';
import { getAllPages, getPage } from '@/lib/content';

type Params = { slug: string[] };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getAllPages().map(p => ({ slug: p.path.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage('/' + slug.join('/'));
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: page.path },
    openGraph: { title: page.metaTitle, description: page.metaDescription, type: 'article' },
  };
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = getPage('/' + slug.join('/'));
  if (!page) notFound();
  const hub = '/ny/westchester/heat-pumps';
  const siblings = getAllPages().filter(p => p.path !== page.path && p.path.startsWith('/ny/westchester'));

  return (
    <article className="guide">
      <div className="wrap narrow">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          {page.path === hub ? <span>Westchester County, NY</span> : <Link href={hub}>Westchester County, NY</Link>}
        </nav>
        <h1>{page.title}</h1>
        <div className="prose">
          <Markdown source={page.body} />
        </div>
      </div>
      {siblings.length > 0 && (
        <section className="more" aria-labelledby="more-heading">
          <div className="wrap narrow">
            <h2 id="more-heading">More guides for Westchester</h2>
            <ul className="guide-list">
              {siblings.map(p => (
                <li key={p.path}>
                  <Link href={p.path}>{p.title}</Link>
                  <span>{p.metaDescription}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
