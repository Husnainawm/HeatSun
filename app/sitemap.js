import { SITE } from '../lib/site';
export default function sitemap() {
  return ['', '/boiler', '/solar', '/privacy'].map((p) => ({ url: SITE.url + p }));
}
