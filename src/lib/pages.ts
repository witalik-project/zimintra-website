import { services } from '../content/services';
import { cases } from '../content/cases';
import { routes, serviceSlugs } from './site';

export type PagePair = { lt: string; en: string };
export const allPages = (): PagePair[] => [
  routes.home,
  routes.services,
  ...services.map((s) => serviceSlugs[s.key]),
  routes.cases,
  ...cases.map((c) => ({ lt: `/projektai/${c.slugs.lt}`, en: `/en/cases/${c.slugs.en}` })),
  routes.about,
  routes.contact,
  routes.privacy,
];
