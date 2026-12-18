import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { personal } from './src/data/personal.ts';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Fills the SEO tags in index.html from src/data/personal.ts,
 * so name, description and links are only ever edited in one place.
 */
function seoFromPersonalData(): Plugin {
  const { seo } = personal;
  const site = seo.siteUrl.replace(/\/$/, '');
  const abs = (path: string) => (site ? `${site}/${path}` : `/${path}`);
  const title = `${personal.name} | ${personal.title}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personal.name,
    jobTitle: personal.title,
    email: `mailto:${personal.email}`,
    address: { '@type': 'PostalAddress', addressLocality: personal.location },
    sameAs: personal.socials.filter((s) => s.platform !== 'email').map((s) => s.href),
    ...(site ? { url: site } : {}),
  };

  const values: Record<string, string> = {
    TITLE: escape(title),
    DESCRIPTION: escape(seo.description),
    KEYWORDS: escape(seo.keywords.join(', ')),
    AUTHOR: escape(personal.name),
    OG_IMAGE: escape(abs(seo.ogImage)),
    CANONICAL: site ? `<link rel="canonical" href="${escape(site + '/')}" />` : '',
    OG_URL: site ? `<meta property="og:url" content="${escape(site + '/')}" />` : '',
    JSON_LD: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  };

  return {
    name: 'seo-from-personal-data',
    transformIndexHtml: (html) => html.replace(/%%(\w+)%%/g, (_, key: string) => values[key] ?? ''),
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFromPersonalData()],
});
