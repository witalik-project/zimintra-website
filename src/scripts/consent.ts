export {};
const KEY = 'zim-consent';
const box = document.querySelector<HTMLElement>('#consent')!;
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () { window.dataLayer!.push(arguments as unknown as Record<string, unknown>); };

const apply = (analytics: boolean, marketing: boolean) => {
  const g = (b: boolean) => (b ? 'granted' : 'denied');
  window.gtag!('consent', 'update', { analytics_storage: g(analytics), ad_storage: g(marketing), ad_user_data: g(marketing), ad_personalization: g(marketing) });
};
const save = (analytics: boolean, marketing: boolean) => {
  try { localStorage.setItem(KEY, JSON.stringify({ analytics, marketing, at: Date.now() })); } catch { /* storage unavailable */ }
  apply(analytics, marketing);
  box.hidden = true;
};

let stored: { analytics: boolean; marketing: boolean } | null = null;
try { stored = JSON.parse(localStorage.getItem(KEY) ?? 'null'); } catch { /* ignore */ }
if (stored) apply(stored.analytics, stored.marketing); else box.hidden = false;

box.addEventListener('click', (e) => {
  const act = (e.target as HTMLElement).closest<HTMLElement>('[data-consent]')?.dataset.consent;
  if (act === 'accept') save(true, true);
  else if (act === 'reject') save(false, false);
  else if (act === 'custom') box.querySelector<HTMLElement>('.consent-opts')!.hidden = false;
  else if (act === 'save') save(box.querySelector<HTMLInputElement>('[name=analytics]')!.checked, box.querySelector<HTMLInputElement>('[name=marketing]')!.checked);
});
document.addEventListener('click', (e) => {
  if ((e.target as Element).closest('[data-consent-open]')) {
    box.querySelector<HTMLInputElement>('[name=analytics]')!.checked = !!stored?.analytics;
    box.querySelector<HTMLInputElement>('[name=marketing]')!.checked = !!stored?.marketing;
    box.querySelector<HTMLElement>('.consent-opts')!.hidden = false;
    box.hidden = false;
  }
});
