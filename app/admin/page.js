import { redirect } from 'next/navigation';
import { isAdmin, adminDb, STATUSES } from '../../lib/admin';
import { setStatus, logout } from './actions';
import './admin.css';

export const metadata = { title: 'Leads', robots: { index: false, follow: false } };

const LABELS = { ownership: 'Ownership', problem: 'Problem', timeframe: 'When', bill: 'Monthly bill', roof: 'Roof faces', battery: 'Battery' };
const href = (service, status) => {
  const q = new URLSearchParams();
  if (service) q.set('service', service);
  if (status) q.set('status', status);
  return q.size ? `/admin?${q}` : '/admin';
};

export default async function Admin({ searchParams }) {
  if (!(await isAdmin())) redirect('/admin/login');
  const { service = '', status = '' } = await searchParams;
  const { data, error } = await adminDb().from('leads').select('*').order('created_at', { ascending: false }).limit(500);
  const inService = (data || []).filter((l) => !service || l.service === service);
  const leads = inService.filter((l) => !status || l.status === status);

  return (
    <main className="admin">
      <div className="bar">
        <h1>Heatsun leads</h1>
        <nav aria-label="Service">
          {[['', 'All'], ['boiler', 'Boiler'], ['solar', 'Solar']].map(([v, name]) => <a key={v} href={href(v, status)} aria-current={service === v ? 'page' : undefined}>{name}</a>)}
        </nav>
        <form action={logout}><button>Sign out</button></form>
      </div>
      <div className="body">
        <nav className="counts" aria-label="Status">
          {['', ...STATUSES].map((s) => (
            <a key={s} href={href(service, s)} aria-current={status === s ? 'page' : undefined}>
              <strong>{s ? inService.filter((l) => l.status === s).length : inService.length}</strong>{s || 'all'}
            </a>
          ))}
        </nav>
        {error && <p className="error" role="alert">Could not load leads: {error.message}</p>}
        {!error && leads.length === 0 && <p>No leads here yet. Try another filter.</p>}
        {leads.map((l) => (
          <article key={l.id} className={`lead ${l.status}`}>
            <div>
              <h2>{l.name}</h2>
              <p>{l.service === 'solar' ? 'Solar' : 'Boiler'} request</p>
              <p className="muted">{new Date(l.created_at).toLocaleString('en-GB', { timeZone: 'Europe/London', dateStyle: 'medium', timeStyle: 'short' })}</p>
            </div>
            <div>
              <a href={`tel:${l.phone}`}>{l.phone}</a>
              <a href={`mailto:${l.email}`}>{l.email}</a>
              <p>{l.address}, {l.postcode}</p>
            </div>
            <dl>
              {Object.entries(l.answers || {}).map(([k, v]) => <div key={k}><dt>{LABELS[k] || k}</dt><dd>{v}</dd></div>)}
              <div><dt>Installer</dt><dd>{l.installer}</dd></div>
            </dl>
            <form action={setStatus}>
              <input type="hidden" name="id" value={l.id} />
              <select key={l.status} name="status" defaultValue={l.status} aria-label={`Status for ${l.name}`}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <button>Save status</button>
            </form>
          </article>
        ))}
      </div>
    </main>
  );
}
