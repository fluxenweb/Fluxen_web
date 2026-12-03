import { createContext, useContext } from 'react';
import ru from './ru';

export { LOCALES } from '../routes';

export const LocaleContext = createContext({ locale: 'ru', t: ru, hrefFor: () => '/' });

export const useLocale = () => useContext(LocaleContext);
