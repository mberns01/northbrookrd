import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap narrow page-simple">
      <h1>That page isn&apos;t on this street</h1>
      <p className="lede">It may have moved, or it isn&apos;t written yet.</p>
      <p><Link href="/ny/westchester/heat-pumps">Go to the Westchester heat pump guide</Link></p>
    </div>
  );
}
