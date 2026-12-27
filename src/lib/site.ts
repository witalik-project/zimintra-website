export type Lang = 'lt' | 'en';
export const TARGET = __TARGET__;
export const isTestBuild = TARGET !== 'hostinger';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// Every internal link goes through here so the base path is never hard-coded.
export const href = (path: string) => `${base}${path === '/' ? '/' : path}`;

export const routes = {
  home: { lt: '/', en: '/en/' },
  services: { lt: '/paslaugos', en: '/en/services' },
  cases: { lt: '/projektai', en: '/en/cases' },
  about: { lt: '/apie-mus', en: '/en/about' },
  contact: { lt: '/kontaktai', en: '/en/contact' },
  privacy: { lt: '/privatumas', en: '/en/privacy' },
} as const;

export const serviceSlugs = {
  cleaning: { lt: '/paslaugos/ortakiu-valymas', en: '/en/services/duct-and-hood-cleaning' },
  fans: { lt: '/paslaugos/ventiliatoriai-ir-vedinimo-irenginiai', en: '/en/services/fans-and-air-handling-units' },
  ozonators: { lt: '/paslaugos/ozonatoriai', en: '/en/services/ozonators' },
  cooling: { lt: '/paslaugos/saldymas-ir-kondicionavimas', en: '/en/services/refrigeration-and-air-conditioning' },
  postconstruction: { lt: '/paslaugos/valymas-po-statybu', en: '/en/services/post-construction-cleaning' },
  emergency: { lt: '/paslaugos/avarinis-reagavimas', en: '/en/services/emergency-response' },
} as const;
export type ServiceKey = keyof typeof serviceSlugs;
