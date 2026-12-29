import { TARGET } from '../lib/site';
import site from '../data/site.json';

export type Fact<T> = { value: T; confirmed: boolean; required: boolean };
const f = <T>(value: T, confirmed: boolean, required = true): Fact<T> => ({ value, confirmed, required });
const text = (v: string, required = true) => f(v, v.trim() !== '', required);

export const company = {
  name: f(site.companyName, true, false),
  phone: f(site.phone, true, false),
  phoneTel: f(site.phoneTel, true, false),
  emailGeneral: f(site.email, true, false),
  requestInbox: text(site.requestInbox),
  companyCode: text(site.companyCode),
  vatCode: text(site.vatCode, false),
  address: text(site.address),
};

export function assertConfirmed() {
  if (TARGET !== 'hostinger') return;
  const open = Object.entries(company).filter(([, v]) => v.required && !v.confirmed).map(([k]) => k);
  if (open.length) throw new Error(`Unconfirmed company facts block the production build: ${open.join(', ')}`);
}
