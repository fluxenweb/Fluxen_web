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

// The app has started, so reveal effects can run: cancel the "show everything" fallback in index.html.
clearTimeout(window.fwRevealFallback);

const container = document.getElementById('root');
const route = getRoute(window.location.pathname);
const app = (
  <StrictMode>
    <RouteContext.Provider value={route}>
      <LocaleProvider route={route}>
        <App />
      </LocaleProvider>
    </RouteContext.Provider>
  </StrictMode>
);

// The build prerenders every page, in its URL's language, with full motion (scripts/prerender.mjs).
// Hydrate that HTML only when it is this page's own (its canonical matches the URL).
// Otherwise render from scratch: reduced motion (no intro loader), the dev server
// (empty #root), or a server that answered with another page's HTML.
const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
const servedPath = canonical ? normalizePath(new URL(canonical).pathname) : null;
const canHydrate = container.hasChildNodes() && servedPath === route.path && !prefersReducedMotion();

if (canHydrate) {
  hydrateRoot(container, app);
} else {
  container.textContent = '';
  createRoot(container).render(app);
}
