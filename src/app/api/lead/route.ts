import { NextResponse } from 'next/server';

// Forwards get-matched form submissions to the Zite "Lead Intake" automation,
// which saves them to the Leads table and emails Max.
// The webhook URL carries its own token, so it lives in a Vercel environment
// variable (LEAD_WEBHOOK_URL), never in this public repo.

const TEXT_FIELDS = [
  'submissionId', 'name', 'email', 'phone', 'town', 'address', 'homeType', 'utility',
  'heating', 'timeline', 'contact', 'notes', 'sourcePage', 'website', 'test',
] as const;

export async function POST(req: Request) {
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    console.error('LEAD_WEBHOOK_URL is not set');
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 });
  }

  const out: Record<string, unknown> = {};
  for (const key of TEXT_FIELDS) {
    const v = body[key];
    if (typeof v === 'string') out[key] = v.slice(0, key === 'notes' ? 3000 : 300);
  }
  if (Array.isArray(body.interestedIn)) {
    out.interestedIn = body.interestedIn.filter((v): v is string => typeof v === 'string').slice(0, 10);
  }

  // Bots fill the hidden field; pretend it worked and drop it.
  if (out.website) return NextResponse.json({ ok: true });

  const name = String(out.name ?? '').trim();
  const email = String(out.email ?? '').trim();
  const town = String(out.town ?? '').trim();
  if (!name || !town || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !out.submissionId) {
    return NextResponse.json({ ok: false, error: 'missing_fields' }, { status: 400 });
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-webhook-id': String(out.submissionId) },
      body: JSON.stringify(out),
    });
    if (!res.ok && res.status !== 202) {
      console.error('Lead webhook failed', res.status, await res.text().catch(() => ''));
      return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 });
    }
  } catch (err) {
    console.error('Lead webhook error', err);
    return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
