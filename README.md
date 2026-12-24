# FluxenWeb

Site of the FluxenWeb digital studio. React 18 + Vite, plain CSS Modules, Three.js for the hero artifact (lazy-loaded), Lucide icons. Every page is prerendered to static HTML at build time; the contact form posts to one Vercel function (`api/lead.js`).

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/ (prerender, 404.html, sitemap.xml, llms.txt)
npm run preview  # serve the production build
npm run lint
```

## Configure

- **Email, Telegram and social links:** `src/config/site.js`
- **Prices:** `src/data/pricing.js` (amounts in sum); titles and descriptions are in the i18n files
- **All text, in English and Russian:** `src/i18n/en.js` and `ru.js`; inner pages in `pages.en.js` and `pages.ru.js` (same keys in both languages)
- **Pages:** `src/routes.js`; **portfolio:** `src/data/projects.js` (shown on the home page and `/portfolio`)
- **Services list:** `src/data/services.js`

## Languages

The URL alone decides the language: Russian at the root (`/services`), English under `/en` (`/en/services`). The EN / RU control in the header links to the same page in the other language. Nothing redirects by browser language.
Both languages use Geist (with Geist Mono for small labels), which covers Latin and Cyrillic.

## Notes

- The contact form posts to `/api/lead`, which sends the request to Telegram and email. Keys live in Vercel's environment variables; setup is in `docs/form-setup.md`. If sending fails, the visitor gets a pre-filled `mailto:` link instead. `npm run dev` does not run the function, so locally the form always ends in that fallback.
- Text is hidden for reveal effects only while `<html>` has the `js` class. Without JavaScript, or if it has not started within 3 s, the page shows everything (`index.html`, `src/styles/animations.css`).
- Choosing a price row scrolls to the contact form and pre-selects that project type.
- `prefers-reduced-motion` turns off the loader, scroll-lit text, WebGL animation and the other motion effects.
- Press **G** anywhere to toggle the 12-column layout grid.
