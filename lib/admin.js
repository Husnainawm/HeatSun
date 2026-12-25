import 'server-only';
import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

const COOKIE = 'hs_admin';
const HOURS = 8;
export const STATUSES = ['new', 'sent', 'booked', 'bad'];
export const adminDb = () => createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);

const configured = () => Boolean(process.env.ADMIN_USER && process.env.ADMIN_PASSWORD);
const same = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
};
const sign = (exp) => createHmac('sha256', `${process.env.SUPABASE_SECRET_KEY}:${process.env.ADMIN_USER}:${process.env.ADMIN_PASSWORD}`).update(String(exp)).digest('hex');

export async function isAdmin() {
  const [exp, mac] = ((await cookies()).get(COOKIE)?.value || '').split('.');
  return configured() && Number(exp) > Date.now() && same(mac, sign(exp));
}

export async function signIn(user, password) {
  if (!configured() || !same(user, process.env.ADMIN_USER) || !same(password, process.env.ADMIN_PASSWORD)) return false;
  const exp = Date.now() + HOURS * 3600000;
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: HOURS * 3600 });
  return true;
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}