import { useEffect, useMemo } from 'react';
import { LocaleContext } from './LocaleContext';
import en from './en';
import ru from './ru';
import { counterpart, getMeta, routes } from '../routes';

const dictionaries = { en, ru };

/**
 * The page's language comes from its URL (route.locale): /services is Russian,
 * /en/services English. Switching language opens the same page in the other one.
 */
export default function LocaleProvider({ route = routes[0], children }) {
  const { locale } = route;
  const t = dictionaries[locale];

  useEffect(() => {
    // Keeps the tab title in step if this page is ever shown without its prerendered <head>.
    const meta = getMeta(t, route);
    document.documentElement.lang = locale;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [t, route, locale]);

  const value = useMemo(
    () => ({
      locale,
      t,
      /** URL of this page in another language. */
      hrefFor: (code) => counterpart(route, code).path,
    }),
    [locale, t, route],
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
