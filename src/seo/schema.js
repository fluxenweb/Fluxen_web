/**
 * Schema.org structured data (JSON-LD) for every page, built in one place from
 * src/config/site.js and the page copy in src/i18n. scripts/prerender.mjs puts
 * the result into <head>; it never touches the visible markup.
 *
 * Rule: describe only what the page itself shows. No ratings or reviews, no
 * street address until it is published on the site.
 */
import { site } from '../config/site.js';
import { offers } from '../data/offers.js';
import { plans } from '../data/pricing.js';
import { getCrumbs, getMeta } from '../routes.js';

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

/** Texts still waiting for real data ([ЗАПОЛНИТЬ: …], [TO FILL: …]) stay out of the markup. */
const isPlaceholder = (text) => /\[(ЗАПОЛНИТЬ|ПОДТВЕРДИТЬ|TO FILL|TO CONFIRM)/.test(text);

/** Drop a trailing "[ПОДТВЕРДИТЬ: …]"-style note from otherwise real copy. */
const withoutNotes = (text) => text.replace(/\s*\[[^\]]*\]/g, '').trim();

const absolute = (path) => (path === '/' ? `${site.url}/` : `${site.url}${path}`);
const toNumber = (price) => Number(price.replace(/\D/g, ''));

function organization(t) {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    url: `${site.url}/`,
    logo: { '@type': 'ImageObject', url: `${site.url}${site.logo}`, width: 512, height: 512 },
    image: `${site.url}/og-image.png`,
    description: t.meta.description,
    email: site.email,
    telephone: site.phone,
    sameAs: site.socials.map((s) => s.href),
    areaServed: site.areaServed,
    knowsLanguage: site.languages,
    foundingDate: site.foundingYear,
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: site.country },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: site.email,
      telephone: site.phone,
      url: site.telegram,
      availableLanguage: site.languages,
    },
  };
}

function website(t, locale) {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    name: site.name,
    url: `${site.url}/`,
    description: t.meta.description,
    inLanguage: locale,
    publisher: { '@id': ORG_ID },
  };
}

function webPage(t, route, locale) {
  const meta = getMeta(t, route);
  return {
    '@type': route.page === 'faq' ? 'FAQPage' : 'WebPage',
    '@id': `${absolute(route.path)}#webpage`,
    url: absolute(route.path),
    name: meta.title,
    description: meta.description,
    inLanguage: locale,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
  };
}

function breadcrumbs(t, route) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absolute(route.path)}#breadcrumbs`,
    itemListElement: getCrumbs(t, route).map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      item: absolute(crumb.href),
    })),
  };
}

function service(t, route) {
  const offer = offers.find((o) => o.id === route.offer);
  const plan = plans.find((p) => p.id === offer.plan);
  const item = t.pages.service.items[offer.id];
  return {
    '@type': 'Service',
    '@id': `${absolute(route.path)}#service`,
    name: item.name,
    serviceType: item.name,
    description: withoutNotes(item.lede),
    url: absolute(route.path),
    provider: { '@id': ORG_ID },
    areaServed: site.areaServed,
    // The starting price is published on the page ("от 4 990 000 сум").
    offers: {
      '@type': 'Offer',
      url: absolute(route.path),
      priceCurrency: 'UZS',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: toNumber(plan.price),
        priceCurrency: 'UZS',
      },
    },
  };
}

/** Question/answer pairs exactly as shown on /faq, minus the ones still holding placeholders. */
function faqEntities(t) {
  return t.pages.faq.items
    .filter((item) => !isPlaceholder(item.q) && !isPlaceholder(item.a))
    .map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    }));
}

/** The JSON-LD graph of one page, in the given dictionary's language. */
export function buildSchema(t, route, locale) {
  const page = webPage(t, route, locale);
  const graph = [organization(t), website(t, locale), page];

  if (route.page !== 'home') {
    page.breadcrumb = { '@id': `${absolute(route.path)}#breadcrumbs` };
    graph.push(breadcrumbs(t, route));
  }
  if (route.page === 'service') {
    const s = service(t, route);
    page.mainEntity = { '@id': s['@id'] };
    graph.push(s);
  }
  if (route.page === 'faq') page.mainEntity = faqEntities(t);

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Serialize for a <script type="application/ld+json"> tag (no "</script>" can break out). */
export function schemaScript(schema) {
  const json = JSON.stringify(schema).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}
