import { createContext, useContext } from 'react';
import { localize, routes } from './routes';

export const RouteContext = createContext(routes[0]);

/** The page being shown: { path, page, offer? }. */
export const useRoute = () => useContext(RouteContext);

/** Turns a language-neutral path ("/faq") into a link in the page's language ("/en/faq"). */
export function useLocalHref() {
  const { locale } = useRoute();
  return (base) => localize(base, locale);
}
