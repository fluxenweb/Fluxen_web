/**
 * The site's pages. Each one is prerendered to dist/<path>/index.html
 * (scripts/prerender.mjs) and listed in the sitemap (scripts/sitemap.mjs).
 * Plain JS on purpose: the Node build scripts import it too.
 */
import { offers } from './data/offers.js';

export const routes = [
  { path: '/', page: 'home' },
  { path: '/services', page: 'services' },
  ...offers.map((offer) => ({ path: `/services/${offer.slug}`, page: 'service', offer: offer.id })),
  { path: '/pricing', page: 'pricing' },
  { path: '/faq', page: 'faq' },
  { path: '/about', page: 'about' },
  { path: '/contact', page: 'contact' },
];

/** Home-page sections each page also shows, so menu anchors can stay on the page. */
const sectionsOnPage = {
  home: ['pricing', 'services', 'studio', 'contact'],
  services: ['services', 'contact'],
  service: ['contact'],
  pricing: ['pricing', 'contact'],
  faq: ['contact'],
  about: ['studio', 'contact'],
  contact: ['contact'],
};

export function normalizePath(path) {
  const clean = (path || '/').replace(/\/index\.html$/, '').replace(/\/+$/, '');
  return clean || '/';
}

export function getRoute(path) {
  const clean = normalizePath(path);
  return routes.find((route) => route.path === clean) ?? routes[0];
}

/** Link to a home-page section: an in-page anchor when this page has it, else via the home page. */
export function sectionHref(route, id) {
  return sectionsOnPage[route.page]?.includes(id) ? `#${id}` : `/#${id}`;
}

/** Title and description of a page in the given dictionary. */
export function getMeta(t, route) {
  if (route.page === 'home') return t.meta;
  if (route.page === 'service') return t.pages.service.items[route.offer].meta;
  return t.pages[route.page].meta;
}
