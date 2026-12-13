import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Heat pump rebate calculator',
  description: 'Estimate the Con Edison or NYSEG heat pump rebate you can qualify for in Westchester County, NY.',
};

export default function RebateCalculator() {
  return (
    <div className="wrap narrow page-simple">
      <h1>Check your rebates</h1>
      <p className="lede">Our rebate calculator is on the way. Until then, the guides below list every amount, with links to the official sources.</p>
      <ul className="link-list">
        <li><Link href="/ny/westchester/heat-pumps/con-ed-rebates">Con Edison heat pump rebates</Link></li>
        <li><Link href="/ny/westchester/heat-pumps">Heat pumps in Westchester: rebates by utility</Link></li>
      </ul>
    </div>
  );
}
