/**
 * /llms.txt (https://llmstxt.org): a short Markdown map of the site for AI
 * assistants, built from the same data as the pages. Only facts the site
 * states; anything still marked [ЗАПОЛНИТЬ]/[TO FILL] is left out.
 */
import { site } from '../config/site.js';
import { offers } from '../data/offers.js';
import { plans } from '../data/pricing.js';
import { getMeta, localize, routes } from '../routes.js';

const absolute = (path) => (path === '/' ? `${site.url}/` : `${site.url}${path}`);
const isPlaceholder = (text) => /\[(ЗАПОЛНИТЬ|ПОДТВЕРДИТЬ|TO FILL|TO CONFIRM)/.test(text);
const priceOf = (offer) => plans.find((p) => p.id === offer.plan).price;

function link(t, route) {
  const meta = getMeta(t, route);
  return `- [${meta.title}](${absolute(route.path)}): ${meta.description}`;
}

const pagesIn = (locale) => routes.filter((r) => r.locale === locale);

/** `dictionaries`: { en, ru } from src/i18n. */
export function buildLlmsTxt(dictionaries) {
  const { en, ru } = dictionaries;
  const services = offers.map((offer) => {
    const name = en.pages.service.items[offer.id].name;
    return `- ${name}: from ${priceOf(offer).replace(/ /g, ',')} UZS (${absolute(localize(`/services/${offer.slug}`, 'en'))})`;
  });
  const faq = en.pages.faq.items
    .filter((item) => !isPlaceholder(item.q) && !isPlaceholder(item.a))
    .map((item) => `- ${item.q} ${item.a}`);

  return [
    `# ${site.name}`,
    '',
    `> ${en.meta.description}`,
    '',
    `${site.name} is an independent, design-driven digital studio that makes websites and web products. Strategy, design and development stay in one small team, so clients talk directly to the people who design and build their project.`,
    'It works remotely with startups and companies worldwide; its local market is Uzbekistan, and prices are in Uzbek sum (UZS).',
    `The site is in Russian (${absolute('/')}) and English (${absolute('/en')}).`,
    '',
    '## Services and starting prices',
    '',
    ...services,
    '',
    `Prices are starting points; the final estimate depends on scope and complexity. The studio gives an estimate within one business day of receiving a brief.`,
    '',
    '## Contact',
    '',
    `- Email: ${site.email}`,
    `- Phone: ${site.phoneDisplay} (also on Telegram: ${site.phoneTelegram})`,
    `- Telegram: ${site.telegram}`,
    ...site.socials.filter((s) => s.label !== 'Telegram').map((s) => `- ${s.label}: ${s.href}`),
    '',
    '## Pages (English)',
    '',
    ...pagesIn('en').map((route) => link(en, route)),
    '',
    '## Страницы (русский)',
    '',
    ...pagesIn('ru').map((route) => link(ru, route)),
    '',
    '## FAQ',
    '',
    ...faq,
    '',
  ].join('\n');
}
