'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';

const INTERESTS = [
  'Whole-house heat pump',
  'Ductless mini-splits',
  'Replacing oil heat',
  'Heat pump water heater',
  'Insulation and air sealing',
  'Not sure yet',
];

type State = 'idle' | 'sending' | 'sent' | 'error';

export function LeadForm() {
  const [state, setState] = useState<State>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload: Record<string, unknown> = {};
    for (const [key, value] of data.entries()) {
      if (key === 'interestedIn') continue;
      payload[key] = String(value);
    }
    payload.interestedIn = data.getAll('interestedIn').map(String);
    payload.submissionId =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    payload.sourcePage = document.referrer || window.location.href;
    if (new URLSearchParams(window.location.search).get('test') === 'yes') payload.test = 'yes';

    setState('sending');
    setError('');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
      form.reset();
    } catch {
      setState('error');
      setError("Something went wrong and we didn't get your details. Please try again in a minute.");
    }
  }

  if (state === 'sent') {
    return (
      <div className="form-done" role="status">
        <h2>Thanks, we have your details.</h2>
        <p>
          We&apos;ll be in touch soon about an installer who fits your home. In the meantime, our{' '}
          <Link href="/ny/westchester/heat-pumps">Westchester heat pump guide</Link> covers the rebates you can qualify for.
        </p>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate={false}>
      <fieldset>
        <legend>About you</legend>
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          Phone <span className="optional">(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </label>
        <label>
          Best way to reach you
          <select name="contact" defaultValue="Email">
            <option>Email</option>
            <option>Phone call</option>
            <option>Text</option>
          </select>
        </label>
      </fieldset>

      <fieldset>
        <legend>About your home</legend>
        <label>
          Town
          <input name="town" autoComplete="address-level2" required maxLength={80} placeholder="e.g. Larchmont" />
        </label>
        <label>
          Street address <span className="optional">(optional, helps the installer check your rebates)</span>
          <input name="address" autoComplete="street-address" maxLength={200} />
        </label>
        <label>
          Type of home
          <select name="homeType" defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Single-family</option>
            <option>2 to 4 family</option>
            <option>Condo or co-op</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Electric company <span className="optional">(the name on your electric bill)</span>
          <select name="utility" defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Con Ed</option>
            <option>NYSEG</option>
            <option>Not sure</option>
          </select>
        </label>
        <label>
          How you heat your home now
          <select name="heating" defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Oil</option>
            <option>Gas</option>
            <option>Propane</option>
            <option>Electric</option>
            <option>Not sure</option>
          </select>
        </label>
      </fieldset>

      <fieldset>
        <legend>What you&apos;re thinking about</legend>
        <div className="checks">
          {INTERESTS.map(i => (
            <label key={i} className="check">
              <input type="checkbox" name="interestedIn" value={i} /> {i}
            </label>
          ))}
        </div>
        <label>
          When you&apos;d like to start
          <select name="timeline" defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>As soon as possible</option>
            <option>Next 3 months</option>
            <option>3 to 12 months</option>
            <option>Just researching</option>
          </select>
        </label>
        <label>
          Anything else we should know? <span className="optional">(optional)</span>
          <textarea name="notes" rows={4} maxLength={3000} placeholder="Radiators, an old oil tank, a full electrical panel..." />
        </label>
      </fieldset>

      {/* Hidden from people; bots fill it in. */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="form-fine">
        We only use your details to connect you with an installer, and we share them only with the installer we match you with.
      </p>
      <button type="submit" className="form-button" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending...' : 'Send my details'}
      </button>
      {state === 'error' ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
