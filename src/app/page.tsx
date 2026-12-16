import Link from 'next/link';
import { StreetSign } from '@/components/StreetSign';
import { getAllPages } from '@/lib/content';

export default function Home() {
  const westchester = getAllPages().filter(p => p.path.startsWith('/ny/westchester'));
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="post-wrap" aria-hidden="true">
            <StreetSign size="large" asLink={false} />
            <span className="post" />
          </div>
          <div className="hero-copy">
            <h1>Straight answers about heat pumps, rebates and home upgrades.</h1>
            <p className="lede">
              The kind of advice you&apos;d get from the neighbor who already did the homework: what your utility pays, when a
              project isn&apos;t worth it, and what to ask an installer. When you&apos;re ready, we&apos;ll match you with a
              licensed, vetted installer for free.
            </p>
            <div className="hero-actions">
              <Link className="text-link" href="/ny/westchester/heat-pumps">Start with the Westchester guide</Link>
              <span className="hero-aside">Already know what you want? <Link href="/get-matched">Get matched with an installer</Link>.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="area">
        <div className="wrap narrow">
          <h2>Westchester County, New York</h2>
          <p>Rebates here come through Con Edison or NYSEG, depending on where you live. Start with the overview, then pick the guide that fits your house.</p>
          <ul className="guide-list">
            {westchester.map(p => (
              <li key={p.path}>
                <Link href={p.path}>{p.title}</Link>
                <span>{p.metaDescription}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
