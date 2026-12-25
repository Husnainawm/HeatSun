import LeadForm from '../../components/LeadForm';
import { SERVICES, SITE } from '../../lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(SERVICES).map((service) => ({ service }));

export async function generateMetadata({ params }) {
  const { service } = await params;
  const { title, description } = SERVICES[service];
  return { title, description, alternates: { canonical: `/${service}` }, openGraph: { title, description, url: `/${service}` } };
}

export default async function ServicePage({ params }) {
  const { service } = await params;
  const s = SERVICES[service];
  const ld = { '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.description, url: `${SITE.url}/${service}`, areaServed: ['Luton', 'Birmingham', 'Leicester', 'Nottingham'], provider: { '@type': 'Organization', name: SITE.name } };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="hero split">
        <div><h1>{s.heading}</h1><p>{s.description}</p><p>Covering Luton, Birmingham, Leicester and Nottingham.</p></div>
        <LeadForm service={service} />
      </section>
      <section className="faq"><h2>Common questions</h2>{s.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    </main>
  );
}
