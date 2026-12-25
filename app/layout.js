import { Bricolage_Grotesque } from 'next/font/google';
import { SITE } from '../lib/site';
import './globals.css';

const font = Bricolage_Grotesque({ subsets: ['latin'] });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Heatsun | Boiler and solar quotes', template: '%s | Heatsun' },
  description: 'Free boiler and solar panel quote requests, matched with local installers.',
  openGraph: { siteName: SITE.name, locale: 'en_GB', type: 'website' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB"><body className={font.className}>
      <header><a className="logo" href="/">Heatsun</a><nav><a href="/boiler">Boilers</a><a href="/solar">Solar</a></nav></header>
      {children}
      <footer><p>Heatsun is not an installer. We pass your request to a named local installer, who may pay us for it.</p><a href="/privacy">Privacy policy</a></footer>
    </body></html>
  );
}
