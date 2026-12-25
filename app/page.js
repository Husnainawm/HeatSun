export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <main className="hero"><div>
      <h1>Warmer home, smaller bills</h1>
      <p>Free quote requests for Luton, Birmingham, Leicester and Nottingham.</p>
      <p className="actions"><a className="btn" href="/boiler">Get a boiler quote</a><a className="btn alt" href="/solar">Get a solar quote</a></p>
    </div></main>
  );
}
