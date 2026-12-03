import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import LocaleProvider from './i18n/LocaleProvider';

/**
 * Build-time render of the page to static HTML (see scripts/prerender.mjs),
 * so search engines and AI crawlers can read the content without JavaScript.
 * The browser then hydrates this markup instead of drawing it from scratch.
 */
export function render() {
  return renderToString(
    <StrictMode>
      <LocaleProvider>
        <App />
      </LocaleProvider>
    </StrictMode>,
  );
}
