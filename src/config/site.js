/**
 * Site-wide configuration: the studio's contact details and profiles.
 */
export const site = {
  name: 'FluxenWeb',
  // Canonical origin (with www): used for the sitemap and robots.txt.
  url: 'https://www.fluxenweb.org',
  email: 'info@fluxenweb.org',
  // Older address, still read; shown second on the contact page.
  emailAlt: 'fluxenweb@gmail.com',
  telegram: 'https://t.me/fluxen_web',
  // Published on the contact page; the same number is on Telegram as @Phijoicya.
  phone: '+998901009209',
  phoneDisplay: '+998 90 100 92 09',
  phoneTelegram: 'https://t.me/Phijoicya',
  socials: [
    { label: 'Telegram', href: 'https://t.me/fluxen_web' },
    { label: 'Instagram', href: 'https://www.instagram.com/fluxen_web/' },
    { label: 'GitHub', href: 'https://github.com/fluxenweb' },
  ],
  // The availability line is translated: edit it in src/i18n/en.js and ru.js.

  // Structured data (src/seo/schema.js). Only facts the site already states.
  logo: '/logo.png', // 512x512, rendered from public/favicon.svg
  languages: ['ru', 'en'],
  // Local clients first (prices in UZS), remote work worldwide (stated in the contact section).
  areaServed: ['Uzbekistan', 'Worldwide'],
  // Shown on the About page (src/i18n/pages.*.js, about.facts); keep both in step.
  foundingYear: '2026',
  city: 'Samarkand',
  country: 'UZ',
  // Not published, so not in the markup: street address.
};

// Section ids; labels are translated in src/i18n.
export const navLinks = ['work', 'pricing', 'services', 'studio', 'contact'];

// Footer index: the same labels, linking to the inner pages (src/routes.js).
export const footerLinks = [
  { id: 'pricing', href: '/pricing' },
  { id: 'services', href: '/services' },
  { id: 'work', href: '/portfolio' },
  { id: 'studio', href: '/about' },
  { id: 'faq', href: '/faq' },
  { id: 'contact', href: '/contact' },
  { id: 'privacy', href: '/privacy' },
];
