import type { Website } from './card';

export interface UserLocalStorage {
  favourites: string[];
  customSites: Website[];
}
