import { services } from '../content/services';
import { routes, serviceSlugs } from './site';

export type PagePair = { lt: string; en: string };
export const allPages = (): PagePair[] => [
  routes.home,
  routes.services,
  ...services.map((s) => serviceSlugs[s.key]),
  routes.about,
  routes.contact,
  routes.privacy,
];
