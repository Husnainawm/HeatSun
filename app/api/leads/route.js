import { createClient } from '@supabase/supabase-js';
import { SERVICES, installerFor, consentText } from '../../../lib/site';

const fail = (error, status = 400) => Response.json({ error }, { status });
const clean = (v) => String(v ?? '').trim().slice(0, 200);

export async function POST(req) {
  console.log('Lead request received');
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== 'object') return fail('Invalid request.');
  if (String(b.hs_trap ?? '').trim()) {
    console.warn('Spam trap triggered');
    return fail('Could not send your request. Please try again.');
  }
  if (!Object.hasOwn(SERVICES, b.service)) return fail('Invalid request.');

  const [address, name, phone, email, postcode] = [b.address, b.name, b.phone, b.email, b.postcode].map(clean);
  if (!address) return fail('Enter your address.');
  if (!name) return fail('Enter your name.');
  if (!/^(\+44|0)\d{9,10}$/.test(phone.replace(/[\s()-]/g, ''))) return fail('Enter a UK phone number.');
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail('Enter a valid email.');
  const installer = installerFor(b.service, postcode);
  if (!installer) return fail('We do not cover that postcode yet.');
  if (b.consent !== 'yes') return fail('Tick the consent box to continue.');

  const answers = { ownership: clean(b.ownership) };
  for (const q of SERVICES[b.service].questions) answers[q.id] = clean(b[q.id]);

  const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);
  const { data, error } = await db.from('leads').insert({
    service: b.service, address, name, phone, email, postcode: postcode.toUpperCase(), answers, installer,
    consent_text: consentText(b.service, installer), source: clean(b.source),
  }).select('id').single();
  if (error) { console.error(error); return fail('Could not save your request. Please try again.', 500); }
  console.log('Lead saved, id:', data.id);
  return Response.json({ ok: true });
}
