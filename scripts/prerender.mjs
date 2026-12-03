// Runs after `vite build` and `vite build --ssr`: renders every page (src/routes.js)
// to HTML, puts it inside <div id="root"> of the built index.html, sets that page's
// title, description, canonical, social tags and JSON-LD (src/seo/schema.js),
// and writes dist/<path>/index.html.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site } from '../src/config/site.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}dist`;
const ssrDir = `${root}dist-ssr`;

const { render, routes } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href);
const template = await readFile(`${dist}/index.html`, 'utf8');
const marker = '<div id="root"></div>';

if (!template.includes(marker)) {
  throw new Error(`prerender: ${marker} not found in dist/index.html`);
}

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Replace the content of one tag in <head>; fail loudly if index.html lost it. */
function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, replacement);
}

function withMeta(html, { title, description }, url) {
  const t = escapeAttr(title);
  const d = escapeAttr(description);
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  html = setTag(html, /(<meta name="description" content=")[^"]*/, `$1${d}`);
  html = setTag(html, /(<link rel="canonical" href=")[^"]*/, `$1${url}`);
  html = setTag(html, /(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  html = setTag(html, /(<meta property="og:title" content=")[^"]*/, `$1${t}`);
  html = setTag(html, /(<meta property="og:description" content=")[^"]*/, `$1${d}`);
  html = setTag(html, /(<meta name="twitter:title" content=")[^"]*/, `$1${t}`);
  html = setTag(html, /(<meta name="twitter:description" content=")[^"]*/, `$1${d}`);
  return html;
}

for (const route of routes) {
  const { html, meta, schema } = render(route.path);
  const url = route.path === '/' ? `${site.url}/` : `${site.url}${route.path}`;
  const page = withMeta(template, meta, url)
    .replace('</head>', `  ${schema}\n  </head>`)
    .replace(marker, `<div id="root">${html}</div>`);
  const dir = route.path === '/' ? dist : `${dist}${route.path}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, page);
  console.log(`prerender: ${route.path.padEnd(28)} ${(html.length / 1024).toFixed(1)} kB  ${meta.title}`);
}

await rm(ssrDir, { recursive: true, force: true });
