/**
 * Services with a page of their own (/services/<slug>). `plan` links to the
 * starting price in data/pricing.js; `type` pre-selects the contact form option.
 * Copy lives in src/i18n/pages.*.js under service.items[id].
 */
export const offers = [
  { id: 'bot', slug: 'telegram-bot', plan: 'bot', type: 'bot' },
  { id: 'corporate', slug: 'corporate-website', plan: 'corporate', type: 'website' },
  { id: 'ecommerce', slug: 'online-store', plan: 'ecommerce', type: 'ecommerce' },
  { id: 'mobile', slug: 'mobile-app', plan: 'mobile', type: 'mobile' },
  { id: 'crm', slug: 'crm', plan: 'crm', type: 'app' },
];
