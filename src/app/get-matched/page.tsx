import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Get matched with a heat pump installer',
  description: 'Tell us about your home and we will match you with a licensed, vetted installer in Westchester County, NY. Free for homeowners.',
};

export default function GetMatched() {
  return (
    <div className="wrap narrow page-simple">
      <h1>Get matched with an installer</h1>
      <p className="lede">
        We&apos;re lining up licensed, vetted heat pump installers across Westchester County now. Matching opens soon, and
        it&apos;s free for homeowners.
      </p>
      <h2>How it will work</h2>
      <ol className="steps">
        <li>You tell us about your home: your town, how you heat it now, and what you want to change.</li>
        <li>We introduce you to an installer enrolled in New York&apos;s Clean Heat program, so they can file your rebate.</li>
        <li>The installer visits, does a heat load calculation, and gives you a quote. You decide.</li>
      </ol>
      <p>In the meantime, these guides cover what you can qualify for:</p>
      <ul className="link-list">
        <li><Link href="/ny/westchester/heat-pumps">Heat pumps in Westchester: rebates, fit and where to start</Link></li>
        <li><Link href="/ny/westchester/heat-pumps/con-ed-rebates">Con Edison heat pump rebates</Link></li>
      </ul>
    </div>
  );
}
