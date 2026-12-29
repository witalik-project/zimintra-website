export {};
const dlg = document.querySelector<HTMLDialogElement>('#req-modal')!;
let opener: HTMLElement | null = null;

function open(kind: 'quote' | 'fault', service: string, title: string, from: HTMLElement) {
  opener = from;
  dlg.querySelectorAll<HTMLElement>('[data-pane]').forEach((p) => (p.hidden = p.dataset.pane !== kind));
  const form = dlg.querySelector<HTMLFormElement>(`[data-pane=${kind}] form`)!;
  if (title) form.querySelector('[data-form-title] span')!.textContent = title;
  form.dispatchEvent(new CustomEvent('preset', { detail: { service } }));
  window.dataLayer?.push({ event: 'form_open', form: kind, service: service || undefined });
  dlg.showModal();
  document.documentElement.classList.add('modal-open');
}

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLElement>('[data-open]');
  if (a && !(e as MouseEvent).metaKey && !(e as MouseEvent).ctrlKey) {
    e.preventDefault();
    open(a.dataset.open as 'quote' | 'fault', a.dataset.service ?? '', a.dataset.title ?? '', a);
    return;
  }
  if (e.target === dlg || (e.target as Element).closest('.modal-x')) dlg.close();
});
dlg.addEventListener('close', () => { document.documentElement.classList.remove('modal-open'); opener?.focus(); });
