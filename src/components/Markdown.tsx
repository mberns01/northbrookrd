import Link from 'next/link';
import Image from 'next/image';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Children, isValidElement, type ReactNode } from 'react';
import { resolveHref } from '@/lib/content';

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return '';
}

const components: Components = {
  a({ href = '', children }) {
    const to = resolveHref(href);
    if (to === null) return <>{children}</>;
    if (to.startsWith('/')) return <Link href={to}>{children}</Link>;
    return (
      <a href={to} target="_blank" rel="noopener">
        {children}
      </a>
    );
  },
  img({ src, alt, title }) {
    if (typeof src !== 'string') return null;
    return (
      <figure className="figure">
        <Image src={src} alt={alt ?? ''} width={1200} height={800} sizes="(max-width: 760px) 100vw, 720px" style={{ width: '100%', height: 'auto' }} />
        {title ? <figcaption>{title}</figcaption> : null}
      </figure>
    );
  },
  p({ children }) {
    const kids = Children.toArray(children);
    // An image on its own line: render the figure without wrapping it in <p>.
    if (kids.length === 1 && isValidElement(kids[0]) && (kids[0] as { type?: unknown }).type === components.img) {
      return <>{children}</>;
    }
    const text = textOf(children);
    if (text.startsWith("We're a free referral service")) return <p className="disclosure">{children}</p>;
    // A paragraph that is only a bold link is a call to action.
    if (kids.length === 1 && isValidElement(kids[0]) && (kids[0] as { type?: unknown }).type === 'strong') {
      const inner = Children.toArray((kids[0] as { props: { children?: ReactNode } }).props.children);
      if (inner.length === 1 && isValidElement(inner[0])) return <p className="cta">{children}</p>;
    }
    // "**Question?**" followed by its answer on the next line: put the answer under the question.
    if (kids.length > 1 && isValidElement(kids[0]) && (kids[0] as { type?: unknown }).type === 'strong' && textOf(kids[0]).trim().endsWith('?')) {
      return <p className="qa">{children}</p>;
    }
    if (text.startsWith('Last updated:')) return <p className="updated">{children}</p>;
    if (text.startsWith('Related:')) return <p className="related">{children}</p>;
    return <p>{children}</p>;
  },
  blockquote({ children }) {
    const quick = textOf(children).trim().startsWith('Quick facts');
    return <aside className={quick ? 'quick-facts' : 'note'}>{children}</aside>;
  },
  table({ children }) {
    return (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    );
  },
};

export function Markdown({ source }: { source: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {source}
    </ReactMarkdown>
  );
}
