import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import LocaleProvider from './i18n/LocaleProvider';
import { RouteContext } from './RouteContext';
import { getMeta, getRoute, routes } from './routes';
import { buildSchema, schemaScript } from './seo/schema';
import { buildLlmsTxt } from './seo/llms';
import en from './i18n/en';
import ru from './i18n/ru';

export { routes };

const dictionaries = { en, ru };

/** Text of /llms.txt, from the same copy as the pages. */
export const llmsTxt = () => buildLlmsTxt(dictionaries);

/**
 * Build-time render of one page to static HTML (see scripts/prerender.mjs),
 * so search engines and AI crawlers can read the content without JavaScript.
 * The browser then hydrates this markup instead of drawing it from scratch.
 */
export function render(path) {
  const route = getRoute(path);
  const t = dictionaries[route.locale];
  const html = renderToString(
    <StrictMode>
      <RouteContext.Provider value={route}>
        <LocaleProvider route={route} t={t}>
          <App />
        </LocaleProvider>
      </RouteContext.Provider>
    </StrictMode>,
  );
  return {
    route,
    html,
    meta: getMeta(t, route),
    schema: schemaScript(buildSchema(t, route, route.locale)),
  };
}
