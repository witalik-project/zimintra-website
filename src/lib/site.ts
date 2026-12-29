export type Lang = 'lt' | 'en';
export const TARGET = __TARGET__;
export const isTestBuild = TARGET !== 'hostinger';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// Every internal link goes through here so the base path is never hard-coded.
export const href = (path: string) => `${base}${path === '/' ? '/' : path}`;

export const routes = {
  home: { lt: '/', en: '/en/' },
  services: { lt: '/paslaugos', en: '/en/services' },
  about: { lt: '/apie-mus', en: '/en/about' },
  contact: { lt: '/kontaktai', en: '/en/contact' },
  privacy: { lt: '/privatumas', en: '/en/privacy' },
} as const;

export type ServiceKey = 'cleaning' | 'fans' | 'ahu' | 'ozonators' | 'filters' | 'ac' | 'fridges' | 'freezers' | 'coldrooms';
const raw = import.meta.glob<{ key: ServiceKey; slug: { lt: string; en: string } }>('../data/services/*.json', { eager: true, import: 'default' });
export const serviceSlugs = Object.fromEntries(Object.values(raw).map((d) => [d.key, d.slug])) as Record<ServiceKey, { lt: string; en: string }>;
