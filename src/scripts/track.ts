export {};
// First-touch source for the request email: campaign tags, click id presence and referrer host only.
try {
  if (!sessionStorage.getItem('zim-src')) {
    const q = new URLSearchParams(location.search);
    const parts = ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => (q.get(k) ? `${k}=${q.get(k)}` : '')).filter(Boolean);
    if (q.has('gclid')) parts.push('gclid=yes');
    if (document.referrer) { const h = new URL(document.referrer).hostname; if (h !== location.hostname) parts.push(`referrer=${h}`); }
    sessionStorage.setItem('zim-src', parts.join(', ') || 'direct');
  }
} catch { /* storage unavailable */ }

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="tel:"], a[href^="mailto:"]');
  if (!a) return;
  window.dataLayer?.push({ event: a.getAttribute('href')!.startsWith('tel:') ? 'phone_click' : 'email_click' });
});
