import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import LocaleProvider from './i18n/LocaleProvider';
import { RouteContext } from './RouteContext';
import { getMeta, getRoute, routes } from './routes';
import { DEFAULT_LOCALE } from './i18n/initialLocale';
import { buildSchema, schemaScript } from './seo/schema';
import en from './i18n/en';
import ru from './i18n/ru';

export { routes };

const dictionaries = { en, ru };

/**
 * Build-time render of one page to static HTML (see scripts/prerender.mjs),
 * so search engines and AI crawlers can read the content without JavaScript.
 * The browser then hydrates this markup instead of drawing it from scratch.
 */
export function render(path) {
  const route = getRoute(path);
  const html = renderToString(
    <StrictMode>
      <RouteContext.Provider value={route}>
        <LocaleProvider route={route}>
          <App />
        </LocaleProvider>
      </RouteContext.Provider>
    </StrictMode>,
  );
  const t = dictionaries[DEFAULT_LOCALE];
  return {
    html,
    meta: getMeta(t, route),
    schema: schemaScript(buildSchema(t, route, DEFAULT_LOCALE)),
  };
}
