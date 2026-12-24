// Runs after `vite build` and `vite build --ssr`: renders every page (src/routes.js)
// to HTML, puts it inside <div id="root"> of the built index.html, sets that page's
// language, title, description, canonical, hreflang alternates, social tags and
// JSON-LD (src/seo/schema.js), and writes dist/<path>/index.html. It also preloads the
// page's dictionary, adds Vercel Web Analytics and checks the CSP in vercel.json.
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site } from '../src/config/site.js';
import { LOCALES, X_DEFAULT_LOCALE, counterpart, routes } from '../src/routes.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}dist`;
const ssrDir = `${root}dist-ssr`;

const { render, llmsTxt } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href);
const template = await readFile(`${dist}/index.html`, 'utf8');
const marker = '<div id="root"></div>';
const manifest = JSON.parse(await readFile(`${dist}/.vite/manifest.json`, 'utf8'));

/** The page's dictionary (loaded by src/main.jsx) and visit counting (switched on in Vercel → Analytics). */
function headExtras(locale) {
  const dictionary = manifest[`src/i18n/${locale}.js`];
  if (!dictionary) throw new Error(`prerender: src/i18n/${locale}.js is not a file of its own in the build`);
  return [
    `<link rel="modulepreload" crossorigin href="/${dictionary.file}" />`,
    '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script>',
    '<script defer src="/_vercel/insights/script.js"></script>',
  ].join('\n    ');
}

/** The browser runs an inline script only if vercel.json's Content-Security-Policy lists its hash. */
const csp = await readFile(`${root}vercel.json`, 'utf8');
function checkCsp(html) {
  for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    const hash = `'sha256-${createHash('sha256').update(code).digest('base64')}'`;
    if (!csp.includes(hash)) {
      throw new Error(`prerender: add ${hash} to script-src in vercel.json for: ${code.slice(0, 60)}…`);
    }
  }
}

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

const OG_LOCALE = { ru: 'ru_RU', en: 'en_US' };
const OG_IMAGE = { ru: '/og-image.png', en: '/og-image-en.png' };
const IMAGE_ALT = { ru: 'FluxenWeb — разработка сайтов на заказ', en: 'FluxenWeb — custom website development' };
const absolute = (path) => (path === '/' ? `${site.url}/` : `${site.url}${path}`);

/** <link rel="alternate" hreflang> to this page in every language, plus x-default. */
function alternates(route) {
  const links = LOCALES.map(
    (locale) => `<link rel="alternate" hreflang="${locale}" href="${absolute(counterpart(route, locale).path)}" />`,
  );
  links.push(
    `<link rel="alternate" hreflang="x-default" href="${absolute(counterpart(route, X_DEFAULT_LOCALE).path)}" />`,
  );
  return links.join('\n    ');
}

function withMeta(html, { title, description }, route) {
  const url = absolute(route.path);
  const { locale } = route;
  const other = LOCALES.find((l) => l !== locale);
  const t = escapeAttr(title);
  const d = escapeAttr(description);
  html = setTag(html, /<html lang="[^"]*">/, `<html lang="${locale}">`);
  html = setTag(html, /(<meta property="og:locale" content=")[^"]*/, `$1${OG_LOCALE[locale]}`);
  html = setTag(html, /(<meta property="og:locale:alternate" content=")[^"]*/, `$1${OG_LOCALE[other]}`);
  html = setTag(html, /(<meta property="og:image" content=")[^"]*/, `$1${site.url}${OG_IMAGE[locale]}`);
  html = setTag(html, /(<meta name="twitter:image" content=")[^"]*/, `$1${site.url}${OG_IMAGE[locale]}`);
  html = setTag(html, /(<meta property="og:image:alt" content=")[^"]*/, `$1${escapeAttr(IMAGE_ALT[locale])}`);
  html = setTag(html, /(<link rel="canonical" href="[^"]*" \/>)/, `$1\n    ${alternates(route)}`);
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
  const page = withMeta(template, meta, route)
    // Functions, so a "$" in the copy is not read as a replacement pattern.
    .replace('</head>', () => `  ${headExtras(route.locale)}\n    ${schema}\n  </head>`)
    .replace(marker, () => `<div id="root">${html}</div>`);
  checkCsp(page);
  const dir = route.path === '/' ? dist : `${dist}${route.path}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, page);
  console.log(`prerender: ${route.path.padEnd(28)} ${(html.length / 1024).toFixed(1)} kB  ${meta.title}`);
}

// Unknown addresses: Vercel serves dist/404.html with status 404. It has no address of its own,
// so no canonical, hreflang, og:url or JSON-LD, and it stays out of search.
{
  const { html, meta, route } = render('/404');
  const page = withMeta(template, meta, route)
    .replace(/\n\s*<link rel="(?:canonical|alternate)"[^>]*>/g, '')
    .replace(/\n\s*<meta property="og:url"[^>]*>/, '')
    .replace('</head>', () => `  <meta name="robots" content="noindex" />\n    ${headExtras(route.locale)}\n  </head>`)
    .replace(marker, () => `<div id="root">${html}</div>`);
  await writeFile(`${dist}/404.html`, page);
  console.log('prerender: /404.html');
}

await writeFile(`${dist}/llms.txt`, llmsTxt());
console.log('prerender: /llms.txt');

await rm(ssrDir, { recursive: true, force: true });
await rm(`${dist}/.vite`, { recursive: true, force: true });
