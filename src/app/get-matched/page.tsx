import type { Metadata } from 'next';
import { LeadForm } from '@/components/LeadForm';
import { DISCLOSURE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Get matched with a heat pump installer',
  description: 'Tell us about your home and we will match you with a licensed, vetted installer in Westchester County, NY. Free for homeowners.',
};

export default function GetMatched() {
  return (
    <div className="wrap narrow page-simple">
      <h1>Tell us about your home</h1>
      <p className="lede">
        A few details about your house help us find an installer who fits it. It takes about two minutes, and it&apos;s
        free.
      </p>
      <h2>How it works</h2>
      <ol className="steps">
        <li>You tell us about your home: your town, how you heat it now, and what you want to change.</li>
        <li>We introduce you to an installer enrolled in New York&apos;s Clean Heat program, so they can file your rebate.</li>
        <li>The installer visits, does a heat load calculation, and gives you a quote. You decide.</li>
      </ol>
      <LeadForm />
      <p className="disclosure">{DISCLOSURE}</p>
    </div>
  );
}
