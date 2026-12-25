import { redirect } from 'next/navigation';
import { isAdmin } from '../../../lib/admin';
import { login } from '../actions';
import '../admin.css';

export const metadata = { title: 'Admin login', robots: { index: false, follow: false } };

export default async function Login({ searchParams }) {
  if (await isAdmin()) redirect('/admin');
  const { error } = await searchParams;
  return (
    <main className="admin login">
      <form action={login}>
        <h1>Heatsun admin</h1>
        <label>Username<input name="user" required autoComplete="username" /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
        {error && <p className="error" role="alert">Wrong username or password.</p>}
        <button>Sign in</button>
      </form>
    </main>
  );
}
