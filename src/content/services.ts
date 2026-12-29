import type { Lang, ServiceKey } from '../lib/site';

export type Group = 'vent' | 'cool';
export type Eq = string | { name: string; text: string };
export type ServiceText = {
  name: string; formName: string; short: string; h1: string; seoTitle: string; seoDescription: string; keywords: string;
  intro: string[]; equipmentTitle: string; equipment: Eq[]; does: string[];
  whenTitle: string; when: { icon: string; text: string }[]; whyTitle: string; whyText: string;
  ctaTitle: string; ctaText: string; quoteButton: string; ctaButton: string;
};
export type Service = { key: ServiceKey; group: Group; related: ServiceKey[]; fgas: boolean; fault: boolean; emergency: boolean; image: string } & Record<Lang, ServiceText>;

const raw = import.meta.glob<Service>('../data/services/*.json', { eager: true, import: 'default' });
const order: ServiceKey[] = ['cleaning', 'fans', 'ahu', 'ozonators', 'filters', 'ac', 'fridges', 'freezers', 'coldrooms'];
export const services: Service[] = order.map((k) => Object.values(raw).find((d) => d.key === k)!);
export const serviceByKey = (k: ServiceKey) => services.find((s) => s.key === k)!;

export const groupNames: Record<Lang, Record<Group, string>> = {
  lt: { vent: 'Vėdinimo sistemų priežiūra ir valymas', cool: 'Šaldymo ir oro kondicionavimo sistemų priežiūra bei remontas' },
  en: { vent: 'Ventilation system maintenance and cleaning', cool: 'Refrigeration and air conditioning maintenance and repair' },
};
