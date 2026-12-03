// Runs at the end of `npm run build`: writes dist/sitemap.xml with every page in
// every language, each listing its language versions (xhtml:link hreflang).
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { site } from '../src/config/site.js';
import { LOCALES, X_DEFAULT_LOCALE, counterpart, routes } from '../src/routes.js';

const absolute = (path) => (path === '/' ? `${site.url}/` : `${site.url}${path}`);
const lastmod = new Date().toISOString().slice(0, 10);

const alternate = (hreflang, route) =>
  `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${absolute(route.path)}" />`;

const urls = routes
  .map((route) =>
    [
      '  <url>',
      `    <loc>${absolute(route.path)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      ...LOCALES.map((locale) => alternate(locale, counterpart(route, locale))),
      alternate('x-default', counterpart(route, X_DEFAULT_LOCALE)),
      '  </url>',
    ].join('\n'),
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

await writeFile(fileURLToPath(new URL('../dist/sitemap.xml', import.meta.url)), xml);
console.log(`sitemap: ${routes.length} URL(s) written to dist/sitemap.xml`);
