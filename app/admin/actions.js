'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { isAdmin, signIn, signOut, adminDb, STATUSES } from '../../lib/admin';

export async function login(formData) {
  if (!(await signIn(formData.get('user'), formData.get('password')))) {
    await new Promise((r) => setTimeout(r, 1000));
    redirect('/admin/login?error=1');
  }
  redirect('/admin');
}

export async function logout() {
  await signOut();
  redirect('/admin/login');
}

export async function setStatus(formData) {
  if (!(await isAdmin())) redirect('/admin/login');
  const id = Number(formData.get('id'));
  const status = formData.get('status');
  if (!Number.isInteger(id) || !STATUSES.includes(status)) return;
  const { error } = await adminDb().from('leads').update({ status }).eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin');
}
