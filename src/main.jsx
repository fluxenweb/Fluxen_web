import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource/geist-mono/latin-400.css';
import '@fontsource/geist-mono/latin-500.css';
import '@fontsource/geist-mono/cyrillic-400.css';
import '@fontsource/geist-mono/cyrillic-500.css';
import './styles/globals.css';
import './styles/animations.css';
import App from './App';
import LocaleProvider from './i18n/LocaleProvider';
import { prefersReducedMotion } from './hooks/useReducedMotion';
import { RouteContext } from './RouteContext';
import { getRoute, normalizePath } from './routes';
import { rememberSource } from './utils/source';

// Only the page's own language is downloaded (scripts/prerender.mjs preloads it).
const dictionaries = {
  ru: () => import('./i18n/ru'),
  en: () => import('./i18n/en'),
};

const container = document.getElementById('root');
const route = getRoute(window.location.pathname);
rememberSource();

// The build prerenders every page, in its URL's language, with full motion (scripts/prerender.mjs).
// Hydrate that HTML only when it is this page's own (its canonical matches the URL).
// Otherwise render from scratch: reduced motion (no intro loader), the dev server
// (empty #root), or a server that answered with another page's HTML.
const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
const servedPath = canonical ? normalizePath(new URL(canonical).pathname) : null;
const canHydrate = container.hasChildNodes() && servedPath === route.path && !prefersReducedMotion();

// If the dictionary fails to load, nothing starts and the prerendered page stays readable:
// the "show everything" fallback in index.html is cancelled only once the app can run.
dictionaries[route.locale]().then(({ default: t }) => {
  clearTimeout(window.fwRevealFallback);
  const app = (
    <StrictMode>
      <RouteContext.Provider value={route}>
        <LocaleProvider route={route} t={t}>
          <App />
        </LocaleProvider>
      </RouteContext.Provider>
    </StrictMode>
  );
  if (canHydrate) {
    hydrateRoot(container, app);
  } else {
    container.textContent = '';
    createRoot(container).render(app);
  }
});
