// Runs at the end of `npm run build`: writes dist/sitemap.xml from the site's public pages.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { site } from '../src/config/site.js';
import { routes } from '../src/routes.js';

const pages = routes.map((route) => route.path);

const lastmod = new Date().toISOString().slice(0, 10);
const urls = pages
  .map((path) => `  <url>\n    <loc>${site.url}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
  .join('\n');
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

await writeFile(fileURLToPath(new URL('../dist/sitemap.xml', import.meta.url)), xml);
console.log(`sitemap: ${pages.length} URL(s) written to dist/sitemap.xml`);
