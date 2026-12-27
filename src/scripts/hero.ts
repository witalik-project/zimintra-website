type Id = 'hood' | 'duct' | 'ozonator' | 'fan' | 'ahu' | 'ac' | 'coldroom';
type Pt = [number, number];
type VB = { x: number; y: number; w: number; h: number };

const root = document.querySelector<HTMLElement>('.hero');
const svg = document.querySelector<SVGSVGElement>('#system-svg');
const canvas = document.querySelector<HTMLCanvasElement>('#air');
if (root && svg && canvas) init(root, svg, canvas);

function init(root: HTMLElement, svg: SVGSVGElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 699px)');
  const broken = new Set<Id>();
  let selected: Id = 'fan';

  // --- geometry (viewBox units) ---
  const FULL: VB = { x: 0, y: 0, w: 800, h: 490 };
  const centers: Record<Id, Pt> = { hood: [260, 165], duct: [300, 70], ozonator: [362, 60], fan: [470, 60], ahu: [626, 60], ac: [90, 160], coldroom: [625, 345] };
  const windowFor = (id: Id): VB => {
    const [cx, cy] = centers[id];
    const w = 340, h = 300;
    return { x: Math.max(0, Math.min(800 - w, cx - w / 2)), y: Math.max(0, Math.min(490 - h, cy - h * 0.3)), w, h };
  };
  const exhaust: Pt[] = [[260, 195], [260, 60], [776, 60]];
  const loop: Pt[] = [[80, 178], [80, 466], [600, 466], [600, 292], [640, 292], [640, 474], [94, 474], [94, 178]];
  const lens = (path: Pt[]) => path.reduce<number[]>((a, p, i) => (i ? [...a, a[i - 1] + Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1])] : [0]), []);
  const exLens = lens(exhaust), loopLens = lens(loop);
  const exLen = exLens[exLens.length - 1], loopLen = loopLens[loopLens.length - 1];
  const at = (path: Pt[], cum: number[], s: number): Pt => {
    let i = 1;
    while (i < cum.length - 1 && cum[i] < s) i++;
    const t = (s - cum[i - 1]) / (cum[i] - cum[i - 1]);
    return [path[i - 1][0] + (path[i][0] - path[i - 1][0]) * t, path[i - 1][1] + (path[i][1] - path[i - 1][1]) * t];
  };

  // --- state effects ---
  const flow = () => {
    let f = 1;
    if (broken.has('fan')) f *= 0.1;
    if (broken.has('duct')) f *= 0.3;
    if (broken.has('hood')) f *= 0.5;
    if (broken.has('ahu')) f *= 0.45;
    return Math.max(f, 0.05);
  };
  const coolFlow = () => (broken.has('ac') || broken.has('coldroom') ? 0.15 : 1);
  const dirt = (x: number) => {
    const oz = broken.has('ozonator') ? 1 : 0.55;
    const end = (broken.has('ozonator') ? 0.85 : 0) + (broken.has('ahu') ? 0.3 : 0);
    const final = Math.min(1, end);
    if (x < 320) return 1;
    if (x < 404) return 1 + (oz - 1) * ((x - 320) / 84);
    if (x < 540) return oz;
    if (x < 712) return oz + (final - oz) * ((x - 540) / 172);
    return final;
  };

  // --- particles ---
  type P = { kind: 0 | 1 | 2; x: number; y: number; vx: number; vy: number; s: number; life: number };
  let parts: P[] = [];
  let quality = 1;
  const dirty = [170, 132, 92], clean = [234, 241, 243], cool = [143, 184, 196], warm = [230, 150, 90];
  const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

  function step(dt: number) {
    const f = flow();
    const kitchenCap = 90 + 160 * (1 - f);
    const kitchenCount = parts.reduce((n, p) => n + (p.kind === 0 ? 1 : 0), 0);
    let spawn = 16 * quality * dt;
    while (spawn > 0 && kitchenCount < kitchenCap) {
      if (Math.random() < spawn) parts.push({ kind: 0, x: 200 + Math.random() * 110, y: 350, vx: (Math.random() - 0.5) * 8, vy: -(30 + Math.random() * 25), s: 0, life: 7 + Math.random() * 6 });
      spawn -= 1;
    }
    let coolSpawn = 6 * quality * dt;
    while (coolSpawn > 0) {
      if (Math.random() < coolSpawn) parts.push({ kind: 2, x: 0, y: 0, vx: 0, vy: 0, s: Math.random() * 40, life: 0 });
      coolSpawn -= 1;
    }
    const keep: P[] = [];
    for (const p of parts) {
      if (p.kind === 0) {
        p.life -= dt * (f < 0.5 ? 0.35 : 1);
        if (p.y > 215) { p.x += p.vx * dt; p.y += p.vy * dt; }
        else if (Math.random() < f * dt * 2.4 && p.x > 170 && p.x < 350) { p.kind = 1; p.s = 0; }
        else {
          p.vx += (Math.random() - 0.5) * 30 * dt;
          p.vy = 6 + Math.random() * 6;
          p.x = Math.max(60, Math.min(430, p.x + p.vx * dt));
          p.y += p.vy * dt;
          if (p.y > 215) p.vy = -10;
        }
        if (p.life > 0) keep.push(p);
      } else if (p.kind === 1) {
        p.s += (115 * f) * dt;
        if (p.s < exLen) keep.push(p);
      } else {
        p.s += 70 * coolFlow() * dt;
        if (p.s > loopLen) p.s -= loopLen;
        keep.push(p);
      }
    }
    parts = keep.length > 700 ? keep.slice(-700) : keep;
  }

  // --- view ---
  let vb: VB = { ...FULL };
  let target: VB = { ...FULL };
  let cssW = 0, cssH = 0, dpr = 1;

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cssW = r.width; cssH = r.height;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
  }
  function setTarget(immediate: boolean) {
    target = narrow.matches ? windowFor(selected) : { ...FULL };
    if (immediate || reduced.matches) { vb = { ...target }; applyVB(); }
  }
  const applyVB = () => svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  function tween() {
    let moving = false;
    for (const k of ['x', 'y', 'w', 'h'] as const) {
      const d = target[k] - vb[k];
      if (Math.abs(d) > 0.3) { vb[k] += d * 0.16; moving = true; } else vb[k] = target[k];
    }
    if (moving) applyVB();
  }

  let haze = 0;
  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const k = (cssW / vb.w) * dpr;
    ctx.setTransform(k, 0, 0, k, -vb.x * k, -vb.y * k);
    const wantHaze = 1 - flow();
    haze += (wantHaze - haze) * (reduced.matches ? 1 : 0.02);
    if (haze > 0.02) {
      const g = ctx.createLinearGradient(0, 195, 0, 400);
      g.addColorStop(0, 'rgba(120,92,62,0)');
      g.addColorStop(0.12, `rgba(120,92,62,${(haze * 0.5).toFixed(3)})`);
      g.addColorStop(1, 'rgba(120,92,62,0)');
      ctx.fillStyle = g;
      ctx.fillRect(34, 195, 412, 205);
    }
    const heatCool = coolFlow() < 1;
    for (const p of parts) {
      let x: number, y: number, c: number[], a: number, r: number;
      if (p.kind === 0) {
        x = p.x; y = p.y; c = dirty; a = Math.min(0.6, p.life / 4) * 0.85; r = 2.8;
      } else if (p.kind === 1) {
        [x, y] = at(exhaust, exLens, p.s);
        const d = dirt(x < 262 ? 100 : x);
        c = mix(clean, dirty, d); a = 0.35 + 0.4 * (1 - d); r = 2.2;
      } else {
        [x, y] = at(loop, loopLens, p.s);
        c = heatCool ? mix(cool, warm, 0.7) : cool; a = 0.85; r = 2;
      }
      ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
  }

  // --- loop with pause rules ---
  let visible = true, last = 0, raf = 0, slow = 0, frames = 0;
  function frame(now: number) {
    raf = 0;
    if (!visible || document.hidden || reduced.matches) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (dt > 0.026) slow++;
    if (++frames === 90) { if (slow > 30) quality = Math.max(0.35, quality * 0.7); slow = 0; frames = 0; }
    step(dt); tween(); draw();
    raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (reduced.matches) { staticFrame(); return; }
    if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  function staticFrame() {
    parts = [];
    for (let i = 0; i < 160; i++) step(0.05);
    draw();
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; root.classList.toggle('paused', !visible); kick(); }).observe(root);
  document.addEventListener('visibilitychange', () => { root.classList.toggle('paused', document.hidden); kick(); });
  new ResizeObserver(() => { resize(); draw(); }).observe(canvas);
  reduced.addEventListener('change', () => { root.classList.toggle('still', reduced.matches); setTarget(true); kick(); });
  narrow.addEventListener('change', () => { setTarget(true); resize(); draw(); });

  // --- UI ---
  const q = <T extends Element>(s: string, el: ParentNode = root) => el.querySelector<T>(s)!;
  const qa = <T extends Element>(s: string, el: ParentNode = root) => [...el.querySelectorAll<T>(s)];
  const heatK = q<SVGElement>('#heat-kitchen'), heatC = q<SVGElement>('#heat-cold');

  function render() {
    for (const el of qa<SVGElement>('.part')) {
      const id = el.dataset.part as Id;
      el.classList.toggle('is-selected', id === selected);
      el.classList.toggle('is-broken', broken.has(id));
      el.setAttribute('aria-pressed', String(id === selected));
    }
    for (const el of qa<HTMLElement>('.chip')) {
      const id = el.dataset.part as Id;
      el.classList.toggle('is-selected', id === selected);
      el.classList.toggle('is-broken', broken.has(id));
      if (id === selected) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
      const name = el.firstChild!.textContent!;
      el.setAttribute('aria-label', broken.has(id) ? `${name}, ${root.dataset.stopped}` : name);
    }
    for (const el of qa<HTMLElement>('.panel')) {
      const id = el.dataset.part as Id;
      el.hidden = id !== selected;
      const b = broken.has(id);
      const sw = q<HTMLButtonElement>('.switch', el);
      sw.setAttribute('aria-checked', String(b));
      q('.switch-state', sw).textContent = b ? root.dataset.on! : root.dataset.off!;
      q<HTMLElement>('.consequence', el).hidden = !b;
      q<HTMLElement>('.fault-actions', el).hidden = !b;
      if (b) q<HTMLElement>('.repaired', el).hidden = true;
    }
    const f = flow();
    root.style.setProperty('--spin', f < 0.2 ? '0s' : `${(1.6 / f).toFixed(2)}s`);
    root.style.setProperty('--spin-state', f < 0.2 ? 'paused' : 'running');
    heatK.style.opacity = broken.has('ac') ? '1' : '0';
    heatC.style.opacity = broken.has('coldroom') ? '1' : '0';
    root.classList.toggle('any-broken', broken.size > 0);
    const gauge = (g: string, pct: number, word: string, bad: boolean) => {
      const el = q<HTMLElement>(`.gauge[data-g=${g}]`);
      q<HTMLElement>('i', el).style.width = `${Math.round(pct)}%`;
      q<HTMLElement>('.gauge-state', el).textContent = word;
      el.classList.toggle('bad', bad);
    };
    const g = (n: string) => q<HTMLElement>(`.gauge[data-g=${n}]`).dataset;
    gauge('flow', f * 100, f > 0.8 ? g('flow').ok! : f > 0.25 ? g('flow').low! : g('flow').off!, f <= 0.8);
    const outClean = 1 - dirt(780);
    gauge('outlet', outClean * 100, outClean > 0.6 ? g('outlet').clean! : g('outlet').dirty!, outClean <= 0.6);
    gauge('cooling', coolFlow() * 100, coolFlow() === 1 ? g('cooling').ok! : g('cooling').off!, coolFlow() < 1);
    setTarget(false);
    if (reduced.matches) staticFrame();
  }

  function select(id: Id) { selected = id; render(); kick(); }
  function toggle(id: Id) {
    const was = broken.has(id);
    if (was) broken.delete(id); else broken.add(id);
    render();
    if (was) q<HTMLElement>('.repaired', q(`.panel[data-part=${id}]`)).hidden = false;
    kick();
  }

  for (const el of qa<SVGElement>('.part')) {
    const id = el.dataset.part as Id;
    el.addEventListener('click', () => select(id));
    el.addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter' || (e as KeyboardEvent).key === ' ') { e.preventDefault(); select(id); } });
  }
  for (const el of qa<HTMLAnchorElement>('.chip')) {
    el.addEventListener('click', (e) => { e.preventDefault(); select(el.dataset.part as Id); el.scrollIntoView({ block: 'nearest', inline: 'center' }); });
  }
  for (const el of qa<HTMLElement>('.panel')) {
    const id = el.dataset.part as Id;
    q('.switch', el).addEventListener('click', () => toggle(id));
    q('.restore', el).addEventListener('click', () => toggle(id));
  }

  root.classList.toggle('still', reduced.matches);
  const fromHash = location.hash.replace('#panel-', '') as Id;
  if (location.hash.startsWith('#panel-') && fromHash in centers) selected = fromHash;

  // pointer tilt: desktop only, skipped for reduced motion
  const stage = q<HTMLElement>('.stage');
  const tilt = q<HTMLElement>('.tilt');
  if (matchMedia('(hover: hover) and (min-width: 900px)').matches) {
    tilt.addEventListener('pointermove', (ev) => {
      if (reduced.matches) return;
      const r = tilt.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
      stage.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
      stage.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
      stage.style.setProperty('--gx', `${(-x * 26).toFixed(1)}px`);
      stage.style.setProperty('--gy', `${(-y * 18).toFixed(1)}px`);
    });
    tilt.addEventListener('pointerleave', () => ['--rx', '--ry', '--gx', '--gy'].forEach((v) => stage.style.removeProperty(v)));
  }
  resize(); setTarget(true); render();
  if (!reduced.matches) { for (let i = 0; i < 120; i++) step(0.05); }
  draw(); kick();
}
