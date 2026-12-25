export const metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <main className="faq">
      <h1>Privacy policy</h1>
      <p><strong>Draft: fill in the bracketed details before launch.</strong></p>
      <p>[Legal name, address, ICO registration number] runs Heatsun and controls your data.</p>
      <p>We collect your address, name, phone, email, postcode and answers about your home so we can arrange a quote. We rely on your consent, and share your details with the installer named on the form.</p>
      <p>We store data using Supabase and keep it for [period].</p>
      <p>To withdraw consent, see, correct or delete your data, email [address]. You can also complain to the Information Commissioner’s Office.</p>
    </main>
  );
}
