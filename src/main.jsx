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
import { DEFAULT_LOCALE, initialLocale } from './i18n/initialLocale';
import { prefersReducedMotion } from './hooks/useReducedMotion';
import { RouteContext } from './RouteContext';
import { getRoute } from './routes';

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

// The build prerenders each page in DEFAULT_LOCALE with full motion (scripts/prerender.mjs).
// Hydrate that HTML when the visitor gets the same page; otherwise (another
// language, reduced motion, or the dev server) render from scratch as before.
const canHydrate =
  container.hasChildNodes() && initialLocale() === DEFAULT_LOCALE && !prefersReducedMotion();

if (canHydrate) {
  hydrateRoot(container, app);
} else {
  container.textContent = '';
  createRoot(container).render(app);
}
