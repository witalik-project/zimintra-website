import { TARGET } from '../lib/site';

export type Fact<T> = { value: T; confirmed: boolean; required: boolean };
const f = <T>(value: T, confirmed: boolean, required = !confirmed): Fact<T> => ({ value, confirmed, required });

export const company = {
  name: f('MB „Zimintra“', true),
  phone: f('+370 611 11584', true),
  phoneTel: f('+37061111584', true),
  emailOwner: f('agnieska@zimintra.lt', true),
  emailGeneral: f('info@zimintra.lt', false),
  ownerName: f('Agnieška Ziminė', true),
  ownerTitle: f({ lt: 'savininkė', en: 'owner' }, false),
  ets: f(true, false),
  fgasCertificate: f('', false),
  clientPermission: f(true, false),
  testimonialPermission: f(true, false),
  companyCode: f('', false),
  address: f('', false),
  requestInbox: f('', false),
};

export function assertConfirmed() {
  if (TARGET !== 'hostinger') return;
  const open = Object.entries(company).filter(([, v]) => v.required && !v.confirmed).map(([k]) => k);
  if (open.length) throw new Error(`Unconfirmed company facts block the production build: ${open.join(', ')}`);
}
