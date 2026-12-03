import { LOCALES } from './LocaleContext';

export const STORAGE_KEY = 'fluxen-locale';

/** The prerendered HTML (scripts/prerender.mjs) is in this language. */
export const DEFAULT_LOCALE = 'en';

/** URL (?lang=ru) wins, then the visitor's saved choice, then the browser language. */
export function initialLocale() {
  if (typeof window === 'undefined') return DEFAULT_LOCALE; // build-time prerender
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (LOCALES.includes(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LOCALES.includes(saved)) return saved;
  } catch {
    /* storage can be unavailable (private mode); fall through */
  }
  const langs = navigator.languages || [navigator.language];
  return langs.some((l) => /^(ru|uk|be|kk)\b/i.test(l || '')) ? 'ru' : 'en';
}
