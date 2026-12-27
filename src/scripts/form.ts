type Ui = (typeof import('../content/ui'))['ui']['lt'];
type Data = Record<string, string>;
type Photo = { blob: Blob; url: string };

declare const __TARGET__: string;

const MAX_PHOTOS = 5;

async function shrink(file: File): Promise<Photo | null> {
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
    // Re-encoding through a canvas drops EXIF, including GPS.
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', 0.8));
    return blob ? { blob, url: URL.createObjectURL(blob) } : null;
  } catch {
    return null;
  }
}

async function realSend(fd: FormData) {
  const res = await fetch('api/request.php', { method: 'POST', body: fd });
  if (!res.ok) throw new Error(String(res.status));
  const j = await res.json();
  if (!j.ok) throw new Error('rejected');
  return j.ref as string;
}

async function mockSend(_fd: FormData) {
  // MOCK_SEND_MARKER: github and local builds only; nothing is sent or stored.
  await new Promise((r) => setTimeout(r, 700));
  if (new URLSearchParams(location.search).get('mock') === 'fail') throw new Error('mock failure');
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `ZIM-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}
const send = __TARGET__ === 'hostinger' ? realSend : mockSend;

export function initForm(form: HTMLFormElement, t: Ui, short: boolean) {
  const e = t.form.errors;
  const key = `zim-draft-${form.dataset.mode}`;
  const q = <T extends Element>(s: string) => form.querySelector<T>(s)!;
  const photos: Photo[] = [];
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | null;
  const val = (n: string) => (field(n)?.value ?? '').trim();
  const route = () => (short ? 'urgent' : (form.querySelector<HTMLInputElement>('input[name=route]:checked')!.value as 'urgent' | 'quote'));

  const applyRoute = () => {
    const r = route();
    form.querySelectorAll<HTMLElement>('[data-for]').forEach((el) => {
      const f = el.dataset.for;
      const on = f === 'both' || f === r;
      el.hidden = !on;
      el.querySelectorAll<HTMLInputElement>('input,select,textarea').forEach((i) => (i.disabled = !on));
    });
    if (field('phone')) field('phone')!.required = r === 'urgent' || short;
  };

  const setErr = (n: string, msg: string | null) => {
    const el = form.querySelector<HTMLElement>(`#${form.dataset.mode}-${n}-err`);
    const input = field(n);
    if (el) { el.hidden = !msg; el.textContent = msg ?? ''; }
    input?.setAttribute('aria-invalid', String(!!msg));
  };

  function validate(): string[] {
    const bad: string[] = [];
    const need = (n: string, m = e.required) => { const ok = !field(n)?.disabled && val(n) === '' ; if (ok) { setErr(n, m); bad.push(n); } else setErr(n, null); };
    const r = route();
    ['phone', 'email', 'what', 'service', 'country', 'city', 'address', 'message', 'name'].forEach((n) => setErr(n, null));
    if (short) {
      need('message');
      if (val('phone') === '') { setErr('phone', e.urgentPhone); bad.push('phone'); }
    } else if (r === 'urgent') {
      ['what', 'country', 'city', 'address'].forEach((n) => need(n));
      if (val('phone') === '') { setErr('phone', e.urgentPhone); bad.push('phone'); }
    } else {
      ['service', 'country', 'city'].forEach((n) => need(n));
      if (val('phone') === '' && val('email') === '') { setErr('phone', e.contact); bad.push('phone'); }
    }
    if (val('phone') && !/^[+()\d][\d\s()+-]{5,}$/.test(val('phone'))) { setErr('phone', e.phone); bad.push('phone'); }
    if (val('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email'))) { setErr('email', e.email); bad.push('email'); }
    return [...new Set(bad)];
  }

  // draft: never lose what was typed
  const save = () => {
    const d: Data = {};
    [...form.elements].forEach((el) => {
      const i = el as HTMLInputElement;
      if (!i.name || i.type === 'file' || i.name === 'website' || i.name === 't0' || i.type === 'radio') return;
      d[i.name] = i.value;
    });
    if (!short) d.__route = route();
    try { localStorage.setItem(key, JSON.stringify(d)); } catch { /* storage unavailable */ }
  };
  const restore = () => {
    try {
      const d: Data = JSON.parse(localStorage.getItem(key) ?? '{}');
      for (const [k, v] of Object.entries(d)) if (k !== '__route' && field(k)) field(k)!.value = v;
      if (d.__route && !short) form.querySelector<HTMLInputElement>(`input[name=route][value=${d.__route}]`)!.checked = true;
    } catch { /* ignore bad draft */ }
  };

  restore();
  const sp = new URLSearchParams(location.search);
  if (!short) {
    if (location.hash === '#pasiulymas') form.querySelector<HTMLInputElement>('input[name=route][value=quote]')!.checked = true;
    if (location.hash === '#gedimas') form.querySelector<HTMLInputElement>('input[name=route][value=urgent]')!.checked = true;
    const preset = (name: string, v: string | null) => { if (v && field(name)) field(name)!.value = v; };
    preset('what', sp.get('issue'));
    preset('part', sp.get('part'));
    const svc = sp.get('service') ?? (form.dataset.service || null);
    preset('service', svc);
    if (svc) form.querySelector<HTMLInputElement>('input[name=route][value=quote]')!.checked = true;
  }
  field('t0')!.value = String(Date.now());
  applyRoute();
  form.addEventListener('input', save);
  form.addEventListener('change', (ev) => { if ((ev.target as HTMLInputElement).name === 'route') { applyRoute(); save(); } });

  // photos
  const thumbs = form.querySelector<HTMLElement>('.thumbs');
  const fileInput = field('photos');
  const drawThumbs = () => {
    if (!thumbs) return;
    thumbs.innerHTML = '';
    photos.forEach((p, i) => {
      const li = document.createElement('li');
      const img = document.createElement('img');
      img.src = p.url; img.alt = '';
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', `${t.form.photos} ${i + 1}: ×`);
      b.onclick = () => { URL.revokeObjectURL(p.url); photos.splice(i, 1); drawThumbs(); };
      li.append(img, b); thumbs.append(li);
    });
  };
  fileInput?.addEventListener('change', async () => {
    const files = [...(fileInput.files ?? [])];
    const room = MAX_PHOTOS - photos.length;
    const err = form.querySelector<HTMLElement>('.photos .err');
    if (err) { err.hidden = files.length <= room; err.textContent = e.photos; }
    for (const f of files.slice(0, Math.max(room, 0))) {
      const p = await shrink(f);
      if (p) photos.push(p);
    }
    fileInput.value = '';
    drawThumbs();
  });

  // submit
  const body = q<HTMLElement>('.form-body'), result = q<HTMLElement>('.form-result');
  const ok = q<HTMLElement>('.res-ok'), fail = q<HTMLElement>('.res-fail'), summary = q<HTMLElement>('.err-summary');
  const btn = q<HTMLButtonElement>('.submit');
  const label = btn.textContent!;

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const bad = validate();
    if (bad.length) {
      summary.textContent = e.summary; summary.hidden = false;
      field(bad[0])?.focus();
      return;
    }
    summary.hidden = true;
    if (val('website')) { show(true, 'ZIM-0000'); return; } // honeypot: bots see a success page, nothing is sent
    btn.disabled = true; btn.textContent = t.form.sending;
    const fd = new FormData();
    fd.append('schema', '1');
    fd.append('route', short ? 'quick' : route());
    fd.append('lang', form.dataset.lang!);
    [...form.elements].forEach((el) => {
      const i = el as HTMLInputElement;
      if (i.name && !i.disabled && i.type !== 'file' && i.type !== 'radio') fd.append(i.name, i.value);
    });
    photos.forEach((p, i) => fd.append('photos[]', p.blob, `photo-${i + 1}.jpg`));
    try {
      const ref = await send(fd);
      try { localStorage.removeItem(key); } catch { /* ignore */ }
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
      dl.innerHTML = '';
      [...form.elements].forEach((el) => {
        const i = el as HTMLInputElement;
        if (!i.name || i.disabled || !i.value || ['website', 't0', 'route'].includes(i.name) || i.type === 'file') return;
        const lab = form.querySelector<HTMLLabelElement>(`label[for="${i.id}"]`)?.firstChild?.textContent ?? i.name;
        const dt = document.createElement('dt'); dt.textContent = lab;
        const dd = document.createElement('dd');
        dd.textContent = i instanceof HTMLSelectElement ? i.selectedOptions[0].text : i.value;
        dl.append(dt, dd);
      });
      if (photos.length) { const dt = document.createElement('dt'); dt.textContent = t.form.photos.replace(/\s*\(.*\)/, ''); const dd = document.createElement('dd'); dd.textContent = String(photos.length); dl.append(dt, dd); }
    }
    result.focus();
  }
  q('.retry').addEventListener('click', () => { result.hidden = true; fail.hidden = true; body.hidden = false; });
}
