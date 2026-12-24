import { createContext, useContext } from 'react';

export { LOCALES } from '../routes';

export const LocaleContext = createContext(null);

export const useLocale = () => useContext(LocaleContext);
