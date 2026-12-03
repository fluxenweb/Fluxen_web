import { useEffect, useMemo, useState } from 'react';
import { LocaleContext } from './LocaleContext';
import { STORAGE_KEY, initialLocale } from './initialLocale';
import en from './en';
import ru from './ru';
import { getMeta, routes } from '../routes';

const dictionaries = { en, ru };

export default function LocaleProvider({ route = routes[0], children }) {
  const [locale, setLocale] = useState(initialLocale);
  const t = dictionaries[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    const meta = getMeta(t, route);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale, t, route]);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
