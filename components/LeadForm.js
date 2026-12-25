'use client';
import { useState } from 'react';
import { SERVICES, installerFor, consentText } from '../lib/site';

export default function LeadForm({ service }) {
  const [postcode, setPostcode] = useState('');
  const [status, setStatus] = useState({ busy: false, done: false, error: '' });
  const installer = installerFor(service, postcode);
  const questions = [{ id: 'ownership', label: 'Do you own the home?', options: ['I own it', 'I am a landlord', 'I rent it'] }, ...SERVICES[service].questions];

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus({ busy: true, done: false, error: '' });
    try {
      const res = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, service, source: window.location.search }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setStatus({ busy: false, done: true, error: '' });
    } catch (err) {
      setStatus({ busy: false, done: false, error: err.message || 'Could not send. Please try again.' });
    }
  }

  if (status.done) return <div className="card" role="status"><h2>Request sent</h2><p>{installer} can now contact you about your quote.</p></div>;

  return (
    <form className="card" onSubmit={submit}>
      <h2>Get your free quote</h2>
      <label>Postcode<input name="postcode" required autoComplete="postal-code" value={postcode} onChange={(e) => setPostcode(e.target.value)} /></label>
      {postcode.replace(/\s/g, '').length >= 5 && !installer && <p className="error">Enter a full postcode. We currently cover LU, B, LE and NG.</p>}
      {questions.map((q) => (
        <label key={q.id}>{q.label}
          <select name={q.id} required defaultValue=""><option value="" disabled>Choose one</option>{q.options.map((o) => <option key={o}>{o}</option>)}</select>
        </label>
      ))}
      <label>House number or name, and street<input name="address" required autoComplete="address-line1" /></label>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <input type="checkbox" className="trap" name="hs_trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {installer && (
        <label className="consent" key={installer}><input type="checkbox" name="consent" value="yes" required />
          <span>{consentText(service, installer)} <a href="/privacy">Privacy policy</a></span></label>
      )}
      {status.error && <p className="error" role="alert">{status.error}</p>}
      <button disabled={status.busy || !installer}>{status.busy ? 'Sending…' : 'Get my free quote'}</button>
    </form>
  );
}
