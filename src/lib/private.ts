import { TARGET } from './site';

type Priv = { clients: string[]; testimonial: { en: string; lt: string; author: string } };
const files = import.meta.glob<Priv>('/local-private/clients.ts', { eager: true });

// Real client names and the testimonial are only used in local builds; the public test build gets placeholders.
export const priv: Priv | null = TARGET === 'local' ? (Object.values(files)[0] ?? null) : null;
