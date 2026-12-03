import { useEffect, useMemo, useState } from 'react';
import { LocaleContext } from './LocaleContext';
import { STORAGE_KEY, initialLocale } from './initialLocale';
import en from './en';
import ru from './ru';

const dictionaries = { en, ru };

export default function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(initialLocale);
  const t = dictionaries[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale, t]);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
