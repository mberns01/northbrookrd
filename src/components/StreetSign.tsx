import Link from 'next/link';
import { SITE } from '@/lib/site';

export function StreetSign({ size = 'small', asLink = true }: { size?: 'small' | 'large'; asLink?: boolean }) {
  const sign = (
    <span className={`sign sign-${size}`} aria-label={SITE.name}>
      <span className="sign-text">North Brook <span className="sign-suffix">Rd</span></span>
    </span>
  );
  return asLink ? (
    <Link href="/" className="sign-link">
      {sign}
    </Link>
  ) : (
    sign
  );
}
