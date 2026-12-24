/**
 * The site's pages, in every language. Each one is prerendered to
 * dist/<path>/index.html (scripts/prerender.mjs) and listed in the sitemap
 * (scripts/sitemap.mjs). Plain JS on purpose: the Node build scripts import it too.
 *
 * The URL alone decides the language: Russian lives at the root (/services),
 * English under /en (/en/services). Nothing redirects by browser language or IP.
 */
import { offers } from './data/offers.js';

export const LOCALES = ['ru', 'en'];
export const DEFAULT_LOCALE = 'ru';
/** Shown to visitors whose language is neither (hreflang x-default). */
export const X_DEFAULT_LOCALE = 'en';

const pages = [
  { base: '/', page: 'home' },
  { base: '/services', page: 'services' },
  ...offers.map((offer) => ({ base: `/services/${offer.slug}`, page: 'service', offer: offer.id })),
  { base: '/pricing', page: 'pricing' },
  { base: '/portfolio', page: 'portfolio' },
  { base: '/faq', page: 'faq' },
  { base: '/about', page: 'about' },
  { base: '/contact', page: 'contact' },
  { base: '/privacy', page: 'privacy' },
];

/** A language-neutral path ("/services") in the given language ("/en/services"). */
export function localize(base, locale) {
  if (locale === DEFAULT_LOCALE) return base;
  return base === '/' ? `/${locale}` : `/${locale}${base}`;
}

/** Every page in every language: { path, base, page, offer?, locale }. */
export const routes = LOCALES.flatMap((locale) =>
  pages.map((p) => ({ ...p, locale, path: localize(p.base, locale) })),
);

/** Home-page sections each page also shows, so menu anchors can stay on the page. */
const sectionsOnPage = {
  home: ['work', 'pricing', 'services', 'studio', 'contact'],
  services: ['services', 'contact'],
  service: ['contact'],
  pricing: ['pricing', 'contact'],
  faq: ['contact'],
  portfolio: ['work', 'contact'],
  about: ['studio', 'contact'],
  contact: ['contact'],
  privacy: [],
};

/** Sections with a fuller page: from elsewhere the menu opens that page, not the home page. */
const sectionPages = { work: '/portfolio' };

/** Unknown addresses. Not in `routes`, so it stays out of the sitemap and llms.txt. */
const notFound = (locale) => ({ base: '/404', page: 'notFound', locale, path: localize('/404', locale) });

export function normalizePath(path) {
  const clean = (path || '/').replace(/\/index\.html$/, '').replace(/\/+$/, '');
  return clean || '/';
}

export function getRoute(path) {
  const clean = normalizePath(path);
  const found = routes.find((route) => route.path === clean);
  if (found) return found;
  // Unknown path: the "not found" page in the language its prefix names.
  const locale = LOCALES.find((l) => l !== DEFAULT_LOCALE && clean.startsWith(`/${l}/`)) ?? DEFAULT_LOCALE;
  return notFound(locale);
}

/** The same page in another language (from "not found": that language's home page). */
export function counterpart(route, locale) {
  const base = route.page === 'notFound' ? '/' : route.base;
  return routes.find((r) => r.base === base && r.locale === locale);
}

/** Link to a section: an in-page anchor when this page has it, else its own page or the home page. */
export function sectionHref(route, id) {
  if (sectionsOnPage[route.page]?.includes(id)) return `#${id}`;
  if (sectionPages[id]) return localize(sectionPages[id], route.locale);
  return `${localize('/', route.locale)}#${id}`;
}

/** Title and description of a page in the given dictionary. */
export function getMeta(t, route) {
  if (route.page === 'home') return t.meta;
  if (route.page === 'service') return t.pages.service.items[route.offer].meta;
  return t.pages[route.page].meta;
}

/**
 * Breadcrumb trail of an inner page: [{ href, label }], home first, current page last.
 * Used by the visible breadcrumbs and the BreadcrumbList markup alike.
 */
export function getCrumbs(t, route) {
  const c = t.pages.common;
  const at = (base) => localize(base, route.locale);
  const home = { href: at('/'), label: c.home };
  switch (route.page) {
    case 'home':
      return [home];
    case 'services':
      return [home, { href: route.path, label: c.services }];
    case 'service':
      return [
        home,
        { href: at('/services'), label: c.services },
        { href: route.path, label: t.pages.service.items[route.offer].name },
      ];
    default:
      return [home, { href: route.path, label: t.pages[route.page].kicker }];
  }
}
