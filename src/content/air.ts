import type { Lang, ServiceKey } from '../lib/site';
import home from '../data/pages/home.json';

export type Stage = { name: string; text: string; service: ServiceKey; anchor: string; cons: string; t?: [number, number] };
type Branch = { tab: string; tabNote: string; sw: string; stages: Stage[] };
type Air = {
  h1: string; lede: string; quote: string; call: string; more: string; prev: string; next: string; steps: string; sim: string; report: string; sceneLabel: string; temp: string;
  vent: Branch; cool: Branch;
};

export const air = home as unknown as Record<Lang, Air>;
