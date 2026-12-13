import type { Metadata } from 'next';
import Link from 'next/link';
import '@fontsource-variable/overpass';
import '@fontsource-variable/literata';
import './globals.css';
import { StreetSign } from '@/components/StreetSign';
import { SITE, DISCLOSURE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: heat pump and home upgrade advice`, template: `%s | ${SITE.name}` },
  description: SITE.tagline,
  robots: SITE.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="wrap header-row">
            <StreetSign />
            <nav aria-label="Main">
              <Link href="/ny/westchester/heat-pumps">Westchester guides</Link>
              <Link href="/get-matched" className="nav-cta">Get matched</Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div>
              <StreetSign />
              <p className="footer-disclosure">{DISCLOSURE}</p>
            </div>
            <nav aria-label="Footer">
              <Link href="/ny/westchester/heat-pumps">Heat pumps in Westchester</Link>
              <Link href="/ny/westchester/heat-pumps/con-ed-rebates">Con Ed rebates</Link>
              <Link href="/get-matched">Get matched with an installer</Link>
              <Link href="/about">About North Brook Rd</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
