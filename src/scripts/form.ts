import { ui } from '../content/ui';

declare const __TARGET__: string;
const MAX_FILES = 5, MAX_BYTES = 10 * 1024 * 1024;
const okType = (f: File) => f.type.startsWith('image/') || /\.(pdf|docx?|xlsx?|txt)$/i.test(f.name);

async function realSend(fd: FormData) {
  const res = await fetch(new URL('api/request.php', document.baseURI), { method: 'POST', body: fd });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || !j.ok) throw new Error('rejected');
  return j.ref as string;
}
async function mockSend(_fd: FormData) {
  // MOCK_SEND_MARKER: github and local builds only; nothing is sent or stored.
  await new Promise((r) => setTimeout(r, 700));
  if (new URLSearchParams(location.search).get('mock') === 'fail') throw new Error('mock failure');
  const d = new Date(), p = (n: number) => String(n).padStart(2, '0');
  return `ZIM-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}
const send = __TARGET__ === 'hostinger' ? realSend : mockSend;

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v: string) => (v.match(/\d/g) ?? []).length >= 7 && /^[+()\d][\d\s()+-]*$/.test(v);

function init(form: HTMLFormElement) {
  const lang = (form.dataset.lang as 'lt' | 'en') ?? 'lt';
  const t = ui[lang].forms, e = t.errors;
  const kind = form.dataset.kind as 'quote' | 'fault';
  const q = <T extends Element>(s: string) => form.querySelector<T>(s)!;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
  const val = (n: string) => field(n)?.value.trim() ?? '';
  const body = q<HTMLElement>('.form-body'), result = q<HTMLElement>('.form-result');
  const ok = q<HTMLElement>('.res-ok'), fail = q<HTMLElement>('.res-fail'), summary = q<HTMLElement>('.err-summary');
  const btn = q<HTMLButtonElement>('.submit'), label = btn.textContent!;
  const picker = q<HTMLInputElement>('input[type=file]'), list = q<HTMLElement>('.files');
  let files: File[] = [];

  const setErr = (n: string, msg: string | null) => {
    const el = form.querySelector<HTMLElement>(`#${n}-err-${form.id}`);
    if (el) { el.hidden = !msg; el.textContent = msg ?? ''; }
    field(n)?.setAttribute('aria-invalid', String(!!msg));
  };
  const renderFiles = () => {
    list.replaceChildren(...files.map((f, i) => {
      const li = document.createElement('li'), b = document.createElement('button');
      li.append(f.name + ' ');
      b.type = 'button'; b.textContent = `${t.remove} ×`; b.className = 'btn-quiet';
      b.addEventListener('click', () => { files.splice(i, 1); renderFiles(); });
      li.append(b);
      return li;
    }));
  };
  picker.addEventListener('change', () => {
    const add = [...picker.files!];
    picker.value = '';
    const bad = add.some((f) => f.size > MAX_BYTES || !okType(f)) || files.length + add.length > MAX_FILES;
    const fe = form.querySelector<HTMLElement>(`#files-err-${form.id}`)!;
    fe.hidden = !bad; fe.textContent = bad ? e.file : '';
    if (bad) return;
    files.push(...add); renderFiles();
    window.dataLayer?.push({ event: 'attachment_added', form: kind });
  });

  const reset = () => {
    result.hidden = true; ok.hidden = true; fail.hidden = true; body.hidden = false; summary.hidden = true;
    form.reset(); files = []; renderFiles();
    form.querySelectorAll<HTMLElement>('.err').forEach((x) => (x.hidden = true));
    field('t0').value = String(Date.now());
  };
  reset();
  const preset = (svc: string) => {
    const s = form.elements.namedItem('service') as HTMLSelectElement | null;
    if (s && svc) s.value = svc;
  };
  preset(form.dataset.service ?? '');
  form.addEventListener('preset', (ev) => { reset(); preset((ev as CustomEvent).detail.service); });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const bad: string[] = [];
    const mark = (n: string, cond: boolean, msg: string) => { if (cond) { setErr(n, msg); bad.push(n); } else setErr(n, null); };
    if (kind === 'quote') {
      const em = val('email'), ph = val('phone');
      mark('phone', !!ph && !isPhone(ph), e.phone);
      mark('email', !!em && !isEmail(em), e.email);
      if (!em && !ph) { setErr('phone', e.contact); bad.push('phone'); }
    } else {
      mark('equipment', !val('equipment'), e.equipment);
      mark('phone', !isPhone(val('phone')), e.phone);
      mark('address', val('address').length < 3, e.address);
    }
    mark('message', val('message').length < 3, e.message);
    if (bad.length) { summary.textContent = e.summary; summary.hidden = false; (field(bad[0]) as HTMLElement).focus(); return; }
    summary.hidden = true;
    if (val('website')) { show(true, 'ZIM-0000'); return; } // honeypot: bots see a success page, nothing is sent
    btn.disabled = true; btn.textContent = t.sending;
    const fd = new FormData(form);
    fd.delete('files');
    files.forEach((f) => fd.append('files[]', f));
    fd.append('lang', lang); fd.append('page', location.pathname);
    fd.append('title', document.title);
    try { fd.append('source', sessionStorage.getItem('zim-src') ?? ''); } catch { /* storage unavailable */ }
    try {
      const ref = await send(fd);
      window.dataLayer?.push(kind === 'quote'
        ? { event: 'generate_lead', service_category: val('service') || 'unspecified', page: location.pathname, language: lang }
        : { event: 'fault_request_submit', equipment: val('equipment'), page: location.pathname, language: lang });
      show(true, ref);
    } catch {
      show(false, '');
    } finally {
      btn.disabled = false; btn.textContent = label;
    }
  });

  function show(good: boolean, ref: string) {
    body.hidden = true; result.hidden = false;
    ok.hidden = !good; fail.hidden = good;
    if (good) {
      q('.ref').textContent = ref;
      const dl = q<HTMLElement>('.sent');
      dl.replaceChildren();
      const rows: [string, string][] = [
        [t.labels.service, (field('service') as unknown as HTMLSelectElement | null)?.selectedOptions[0]?.value ? (field('service') as unknown as HTMLSelectElement).selectedOptions[0].text : ''],
        [t.labels.equipment, val('equipment')], [t.labels.company, val('company')], [t.labels.person, val('person')],
        [t.labels.phone, val('phone')], [t.labels.email, val('email')], [t.labels.address, val('address')],
        [t.labels.country, form.querySelector<HTMLInputElement>('[name=country]:checked')?.value ?? ''], [t.labels.message, val('message')],
      ];
      rows.forEach(([k, v]) => {
        if (!v) return;
        const dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = k; dd.textContent = v; dl.append(dt, dd);
      });
    }
    result.focus();
  }
  q('.retry').addEventListener('click', () => { result.hidden = true; fail.hidden = true; body.hidden = false; });
}

document.querySelectorAll<HTMLFormElement>('form.req').forEach(init);
