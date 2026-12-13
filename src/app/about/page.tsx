import type { Metadata } from 'next';
import Link from 'next/link';
import { DISCLOSURE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About North Brook Rd',
  description: 'Who runs North Brook Rd, how we make money, and where our rebate numbers come from.',
};

export default function About() {
  return (
    <div className="wrap narrow page-simple">
      <h1>About North Brook Rd</h1>
      <p className="lede">North Brook Rd explains home energy upgrades in plain words, starting with heat pumps in Westchester County, New York.</p>
      <h2>How we make money</h2>
      <p>{DISCLOSURE}</p>
      <h2>Where our numbers come from</h2>
      <p>
        Every rebate amount on this site comes from an official source, like the NYS Clean Heat program manual or your
        utility&apos;s own rebate page, and each page links to it. Programs change, so every guide shows when it was last
        updated. If you spot something out of date, the official source wins.
      </p>
      <h2>Why the name</h2>
      <p>Good advice about a house usually comes from someone on your street. That&apos;s the tone we aim for.</p>
      <p><Link href="/get-matched">Get matched with an installer</Link></p>
    </div>
  );
}
