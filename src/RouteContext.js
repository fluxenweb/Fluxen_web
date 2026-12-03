import { createContext, useContext } from 'react';
import { routes } from './routes';

export const RouteContext = createContext(routes[0]);

/** The page being shown: { path, page, offer? }. */
export const useRoute = () => useContext(RouteContext);
