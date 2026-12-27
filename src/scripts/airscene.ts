type V3 = [number, number, number];
type Cam = { t: V3; yaw: number; pitch: number; dist: number };
type Item = { d: number; k: 0 | 1 | 2; p: number[]; c: string; w?: number };

const root = document.querySelector<HTMLElement>('.air');
if (root) init(root);

function init(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('.air-canvas')!;
  const ctx = canvas.getContext('2d')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sticky = root.querySelector<HTMLElement>('.air-sticky')!;
  const steps = [...root.querySelectorAll<HTMLElement>('.air-step')];
  const labels = [...root.querySelectorAll<HTMLElement>('.tag3d')];
  const dots = [...root.querySelectorAll<HTMLButtonElement>('.rail button')];
  const intro = root.querySelector<HTMLElement>('.air-intro')!;
  const sw = root.querySelector<HTMLButtonElement>('.stop-switch')!;
  const stopMsg = root.querySelector<HTMLElement>('.stop-msg')!;
  const N = 8;

  // ---------- world ----------
  const lines: { a: V3; b: V3; al: number; ink: number }[] = [];
  const faces: { v: V3[]; al: number }[] = [];
  const line = (a: V3, b: V3, al = 0.5, ink = 0) => lines.push({ a, b, al, ink });
  const box = (cx: number, cy: number, cz: number, sx: number, sy: number, sz: number, al = 0.55) => {
    const [x0, x1, y0, y1, z0, z1] = [cx - sx / 2, cx + sx / 2, cy - sy / 2, cy + sy / 2, cz - sz / 2, cz + sz / 2];
    const c: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
    [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([i, j]) => line(c[i], c[j], al));
    [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]].forEach((f) => faces.push({ v: f.map((i) => c[i]), al: 0.07 }));
  };
  const ring = (c: V3, r: number, axis: 'x' | 'y', n = 14): V3[] =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return axis === 'x' ? [c[0], c[1] + Math.cos(a) * r, c[2] + Math.sin(a) * r] : [c[0] + Math.cos(a) * r, c[1], c[2] + Math.sin(a) * r];
    });
  const cylinder = (c: V3, r: number, len: number, axis: 'x' | 'y', al = 0.55, n = 14) => {
    const h: V3 = axis === 'x' ? [len / 2, 0, 0] : [0, len / 2, 0];
    const A = ring([c[0] - h[0], c[1] - h[1], c[2] - h[2]], r, axis, n), B = ring([c[0] + h[0], c[1] + h[1], c[2] + h[2]], r, axis, n);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; line(A[i], A[j], al); line(B[i], B[j], al); line(A[i], B[i], al * 0.5); faces.push({ v: [A[i], A[j], B[j], B[i]], al: 0.06 }); }
  };

  // floor and back wall
  for (let x = -10; x <= 15; x++) line([x, 0, -6], [x, 0, 6], 0.1, 1);
  for (let z = -6; z <= 6; z++) line([-10, 0, z], [15, 0, z], 0.1, 1);
  for (let x = -9; x <= -1; x++) line([x, 0, -3], [x, 4, -3], 0.07, 1);
  for (let y = 0; y <= 4; y++) line([-9, y, -3], [-1, y, -3], 0.07, 1);
  [[-9, 0], [-1, 0], [-1, 4], [-9, 4]].forEach(([x, y], i, a) => { const n = a[(i + 1) % 4]; line([x, y, -3], [n[0], n[1], -3], 0.3); });
  line([-9, 4, -3], [-9, 4, 3], 0.2); line([-1, 4, -3], [-1, 4, 3], 0.2); line([-9, 0, 3], [-9, 4, 3], 0.2); line([-9, 4, 3], [-1, 4, 3], 0.2);
  // stove and pans
  box(-5, 0.45, 0, 3.2, 0.9, 1.7, 0.6);
  cylinder([-5.8, 1.0, 0], 0.5, 0.2, 'y', 0.6); cylinder([-4.2, 1.0, 0], 0.5, 0.2, 'y', 0.6);
  // hood: frustum
  {
    const b: V3[] = [[-6.7, 2.6, -1.6], [-3.3, 2.6, -1.6], [-3.3, 2.6, 1.6], [-6.7, 2.6, 1.6]];
    const t: V3[] = [[-5.35, 3.5, -0.35], [-4.65, 3.5, -0.35], [-4.65, 3.5, 0.35], [-5.35, 3.5, 0.35]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; line(b[i], b[j], 0.75); line(t[i], t[j], 0.6); line(b[i], t[i], 0.6); faces.push({ v: [b[i], b[j], t[j], t[i]], al: 0.1 }); }
  }
  // duct path (rounded corner)
  const path: V3[] = [];
  const A: V3 = [-5, 3.4, 0], corner: V3 = [-5, 6.5, 0], R = 1.3, END = 14;
  for (let y = A[1]; y < corner[1] - R; y += 0.1) path.push([-5, y, 0]);
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * (Math.PI / 2); path.push([-5 + R - Math.cos(a) * R, corner[1] - R + Math.sin(a) * R, 0]); }
  for (let x = -5 + R; x <= END; x += 0.1) path.push([x, 6.5, 0]);
  const cum = path.reduce<number[]>((a, p, i) => (i ? [...a, a[i - 1] + Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1], p[2] - path[i - 1][2])] : [0]), []);
  const PLEN = cum[cum.length - 1];
  const sample = (s: number) => { let i = Math.min(path.length - 2, Math.max(0, Math.floor((s / PLEN) * (path.length - 1)))); while (i < path.length - 2 && cum[i + 1] < s) i++; while (i > 0 && cum[i] > s) i--; const t = (s - cum[i]) / (cum[i + 1] - cum[i] || 1); const p = path[i], q = path[i + 1]; return { p: [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t] as V3, t: [q[0] - p[0], q[1] - p[1], q[2] - p[2]] as V3 }; };
  const DR = 0.42;
  const gaps = [[-2.7, -0.3], [1.7, 3.3], [5.4, 10.6]];
  for (let s = 0; s < PLEN; s += 0.8) {
    const { p } = sample(s);
    if (p[1] > 6 && gaps.some(([a, b]) => p[0] > a && p[0] < b)) continue;
    const t = sample(Math.min(s + 0.8, PLEN - 0.01));
    const axis = Math.abs(t.p[0] - p[0]) > Math.abs(t.p[1] - p[1]) ? 'x' : 'y';
    const r1 = ring(p, DR, axis, 10), r2 = ring(t.p, DR, axis, 10);
    for (let i = 0; i < 10; i++) { const j = (i + 1) % 10; line(r1[i], r1[j], 0.4); line(r1[i], r2[i], 0.22); faces.push({ v: [r1[i], r1[j], r2[j], r2[i]], al: 0.035 }); }
  }
  box(-1.5, 6.5, 0, 2.4, 1.6, 1.6); // ozonator
  cylinder([2.5, 6.5, 0], 0.95, 1.5, 'x', 0.65, 16); // fan housing
  box(8, 6.5, 0, 5.2, 2.2, 2.4); // air handling unit
  for (let i = 1; i < 5; i++) line([5.4 + i, 5.45, 1.21], [5.4 + i, 7.55, 1.21], 0.3);

  // ---------- particles ----------
  type P = { k: 0 | 1; p: V3; v: V3; s: number; a: number; r: number; life: number };
  let parts: P[] = [];
  let flow = 1, flowTarget = 1, fanAngle = 0, quality = 1;
  const mobile = matchMedia('(max-width: 699px)').matches;
  const MAXK = mobile ? 90 : 170, MAXD = mobile ? 260 : 520;
  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  const dirt = (x: number, y: number) => {
    if (y < 6 || x < -2.7) return 1;
    if (x < -0.3) return 1 - 0.45 * ((x + 2.7) / 2.4);
    if (x < 5.4) return 0.55;
    if (x < 10.6) return 0.55 * (1 - (x - 5.4) / 5.2);
    return 0;
  };
  function step(dt: number) {
    flow += (flowTarget - flow) * Math.min(1, dt * 1.6);
    fanAngle += dt * 9 * flow;
    const nk = parts.filter((p) => p.k === 0).length;
    const nd = parts.length - nk;
    const cap = MAXK + (1 - flow) * 140;
    for (let n = 0; n < 26 * dt * quality && nk + n < cap; n++) {
      const pan = Math.random() < 0.5 ? -5.8 : -4.2;
      parts.push({ k: 0, p: [pan + rnd(-0.35, 0.35), 1.15, rnd(-0.35, 0.35)], v: [rnd(-0.15, 0.15), rnd(0.7, 1.2), rnd(-0.15, 0.15)], s: 0, a: rnd(0, 6.28), r: rnd(0.05, 0.1), life: rnd(5, 9) });
    }
    const wantD = MAXD * quality * Math.min(1, 0.25 + flow);
    const out: P[] = [];
    let dcount = nd;
    for (const q of parts) {
      if (q.k === 0) {
        q.life -= dt * (flow < 0.5 ? 0.35 : 1);
        q.p[0] += q.v[0] * dt; q.p[1] += q.v[1] * dt; q.p[2] += q.v[2] * dt;
        if (q.p[1] > 2.45) {
          if (Math.abs(q.p[0] + 5) < 1.6 && Math.abs(q.p[2]) < 1.4 && Math.random() < flow * dt * 3.2) { q.k = 1; q.s = 0; q.r = rnd(0.04, 0.09); dcount++; }
          else { q.v[1] = -0.05; q.v[0] += rnd(-1, 1) * dt * 3; q.v[2] += rnd(-1, 1) * dt * 3; q.p[1] = Math.min(q.p[1], 2.5); q.p[0] = Math.max(-8.6, Math.min(-1.4, q.p[0])); q.p[2] = Math.max(-2.7, Math.min(2.7, q.p[2])); }
        }
        if (q.life > 0) out.push(q);
      } else {
        q.s += dt * (1.2 + 5.2 * flow);
        if (q.s < PLEN) out.push(q);
      }
    }
    parts = out;
    // direct duct emitters keep the pipe populated at full flow
    for (let n = 0; n < 40 * dt * flow * quality && dcount < wantD; n++, dcount++) parts.push({ k: 1, p: [0, 0, 0], v: [0, 0, 0], s: 0, a: rnd(0, 6.28), r: rnd(0.04, 0.09), life: 0 });
  }
  const warm = (sec: number) => { parts = []; for (let i = 0; i < sec * 20; i++) step(0.05); };

  // ---------- camera ----------
  const K: Cam[] = [
    { t: [3.2, 3.6, 0], yaw: -0.55, pitch: 0.2, dist: 21 },
    { t: [-5, 1.5, 0], yaw: -0.75, pitch: 0.28, dist: 8.5 },
    { t: [-5, 3.1, 0], yaw: -0.55, pitch: 0.1, dist: 8.5 },
    { t: [-5, 5.2, 0], yaw: -0.95, pitch: 0.12, dist: 9 },
    { t: [-1.5, 6.5, 0], yaw: -0.7, pitch: 0.16, dist: 8.5 },
    { t: [2.5, 6.5, 0], yaw: -0.5, pitch: 0.14, dist: 7.5 },
    { t: [8, 6.5, 0], yaw: -0.6, pitch: 0.2, dist: 12 },
    { t: [13, 6.6, 0], yaw: -0.35, pitch: 0.1, dist: 13 },
  ];
  const ease = (x: number) => x * x * (3 - 2 * x);
  const mixC = (a: Cam, b: Cam, t: number): Cam => ({ t: a.t.map((v, i) => v + (b.t[i] - v) * t) as V3, yaw: a.yaw + (b.yaw - a.yaw) * t, pitch: a.pitch + (b.pitch - a.pitch) * t, dist: a.dist + (b.dist - a.dist) * t });
  const camAt = (sf: number) => { const i = Math.min(N - 2, Math.floor(sf)); return mixC(K[i], K[i + 1], ease(sf - i)); };
  const narrow = () => W < 700;

  let W = 0, H = 0, dpr = 1;
  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  }

  // ---------- render ----------
  let sf = 0, blend = 0, mx = 0.5, my = 0.5, time = 0;
  let camPos: V3 = [0, 0, 0], yawC = 0, pitchC = 0, F = 800, ox = 0, oy = 0;
  const proj = (p: V3): [number, number, number] | null => {
    let x = p[0] - camPos[0], y = p[1] - camPos[1], z = p[2] - camPos[2];
    const cy = Math.cos(yawC), sy = Math.sin(yawC), cp = Math.cos(pitchC), sp = Math.sin(pitchC);
    const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
    const y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
    const d = -z2;
    if (d < 0.5) return null;
    return [ox + (F * x1) / d, oy - (F * y1) / d, d];
  };
  const clean = [170, 226, 240], dirtyC = [226, 150, 98];
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    let cam = camAt(Math.max(0, Math.min(N - 1.001, sf)));
    if (narrow() && sf < 1) cam = mixC(cam, { t: [2, 4.4, 0], yaw: -1.05, pitch: 0.28, dist: 19 }, 1 - sf);
    if (blend > 0.001) cam = mixC(cam, K[2], blend * 0.6);
    const auto = reduced.matches ? 0 : Math.sin(time * 0.12) * 0.1 * (1 - Math.min(1, sf));
    yawC = cam.yaw + auto + (mx - 0.5) * 0.3; pitchC = cam.pitch + (my - 0.5) * 0.12;
    const cp = Math.cos(pitchC), sp = Math.sin(pitchC);
    camPos = [cam.t[0] + Math.sin(yawC) * cam.dist * cp, cam.t[1] + sp * cam.dist, cam.t[2] + Math.cos(yawC) * cam.dist * cp];
    F = Math.min(W * 1.25, H * 1.05);
    ox = W * (W < 700 ? 0.5 : 0.62); oy = H * (W < 700 ? 0.6 : 0.55);
    const items: Item[] = [];
    for (const l of lines) {
      const a = proj(l.a), b = proj(l.b);
      if (!a || !b) continue;
      const d = (a[2] + b[2]) / 2, fade = Math.max(0, Math.min(1, 1.4 - d / 38));
      const al = l.al * fade;
      if (al > 0.01) items.push({ d, k: 0, p: [a[0], a[1], b[0], b[1]], c: l.ink ? `rgba(143,184,196,${al})` : `rgba(210,190,125,${al})`, w: l.ink ? 1 : 1.2 });
    }
    for (const f of faces) {
      const pts = f.v.map(proj);
      if (pts.some((q) => !q)) continue;
      const d = pts.reduce((s, q) => s + q![2], 0) / pts.length;
      items.push({ d, k: 1, p: pts.flatMap((q) => [q![0], q![1]]), c: `rgba(199,174,106,${f.al * Math.max(0, Math.min(1, 1.4 - d / 38))})` });
    }
    // fan blades
    const fc: V3 = [2.5, 6.5, 0];
    for (let i = 0; i < 8; i++) {
      const a0 = fanAngle + (i * Math.PI) / 4;
      const pts = [[0.14, 0], [0.9, 0.14], [0.9, 0.5], [0.14, 0.3]].map(([r, w]) => { const a = a0 + w; return proj([fc[0], fc[1] + Math.cos(a) * r, fc[2] + Math.sin(a) * r]); });
      if (pts.some((q) => !q)) continue;
      const d = pts[0]![2];
      items.push({ d: d - 0.2, k: 1, p: pts.flatMap((q) => [q![0], q![1]]), c: flow < 0.3 ? 'rgba(255,106,85,0.6)' : 'rgba(224,200,130,0.62)' });
    }
    // particles
    for (const q of parts) {
      let w: V3, dr: number;
      if (q.k === 0) { w = q.p; dr = 1; }
      else {
        const { p, t } = sample(q.s);
        const L = Math.hypot(t[0], t[1], t[2]) || 1, T: V3 = [t[0] / L, t[1] / L, t[2] / L];
        let n1: V3 = [T[1], -T[0], 0]; const nl = Math.hypot(n1[0], n1[1]) || 1; n1 = [n1[0] / nl, n1[1] / nl, 0];
        const n2: V3 = [0, 0, 1];
        const rad = DR * 0.7 * (0.3 + 0.7 * Math.sqrt((q.a % 1) + 0.001));
        const ca = Math.cos(q.a * 7), sa = Math.sin(q.a * 7);
        w = [p[0] + (n1[0] * ca) * rad, p[1] + (n1[1] * ca) * rad, p[2] + (n2[2] * sa) * rad];
        dr = dirt(p[0], p[1]);
      }
      const s = proj(w);
      if (!s) continue;
      const col = q.k === 0 ? dirtyC : [0, 1, 2].map((i) => Math.round(clean[i] + (dirtyC[i] - clean[i]) * dr));
      const alpha = q.k === 0 ? Math.min(0.55, q.life / 3) : 0.85;
      items.push({ d: s[2], k: 2, p: [s[0], s[1], (q.r * F) / s[2]], c: `rgba(${col[0]},${col[1]},${col[2]},${alpha})` });
    }
    items.sort((a, b) => b.d - a.d);
    for (const it of items) {
      if (it.k === 0) { ctx.strokeStyle = it.c; ctx.lineWidth = it.w!; ctx.beginPath(); ctx.moveTo(it.p[0], it.p[1]); ctx.lineTo(it.p[2], it.p[3]); ctx.stroke(); }
      else if (it.k === 1) { ctx.fillStyle = it.c; ctx.beginPath(); ctx.moveTo(it.p[0], it.p[1]); for (let i = 2; i < it.p.length; i += 2) ctx.lineTo(it.p[i], it.p[i + 1]); ctx.closePath(); ctx.fill(); }
      else { ctx.fillStyle = it.c; ctx.beginPath(); ctx.arc(it.p[0], it.p[1], Math.max(0.8, it.p[2]), 0, 6.2832); ctx.fill(); }
    }
    // anchored labels
    const cur = Math.round(sf);
    labels.forEach((el) => {
      const [x, y, z] = el.dataset.anchor!.split(',').map(Number);
      const s = proj([x, y, z]);
      const on = s && Number(el.dataset.stage) === cur && !reduced.matches;
      el.classList.toggle('on', !!on);
      if (s && on) el.style.transform = `translate(${s[0]}px, ${s[1]}px)`;
    });
  }

  // ---------- scroll journey ----------
  const progress = () => {
    const r = root.getBoundingClientRect();
    const span = root.offsetHeight - sticky.offsetHeight;
    return span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0;
  };
  let lastStage = -1;
  function applyScroll() {
    if (reduced.matches) { sf = 0; return; }
    sf = progress() * (N - 1);
    const cur = Math.round(sf);
    intro.style.opacity = String(Math.max(0, 1 - sf * 2.2));
    intro.style.pointerEvents = sf > 0.4 ? 'none' : '';
    intro.style.visibility = sf > 0.5 ? 'hidden' : 'visible';
    if (cur !== lastStage) {
      lastStage = cur;
      steps.forEach((s, i) => s.classList.toggle('on', i + 1 === cur));
      dots.forEach((d, i) => { d.classList.toggle('now', i === cur); d.setAttribute('aria-current', String(i === cur)); });
    }
  }
  dots.forEach((d, i) => d.addEventListener('click', () => {
    const span = root.offsetHeight - sticky.offsetHeight;
    window.scrollTo({ top: root.offsetTop + (span * i) / (N - 1), behavior: reduced.matches ? 'auto' : 'smooth' });
  }));

  // ---------- fault switch ----------
  sw.addEventListener('click', () => {
    const stopped = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(stopped));
    root.classList.toggle('is-stopped', stopped);
    stopMsg.hidden = !stopped;
    flowTarget = stopped ? 0.06 : 1;
    if (!stopped) flowTarget = 1;
    if (reduced.matches) { flow = flowTarget; warm(10); draw(); }
    blend = stopped ? 1 : 0;
  });

  // ---------- loop ----------
  let visible = true, last = 0, raf = 0, slow = 0, frames = 0, bl = 0;
  const frame = (now: number) => {
    raf = 0;
    if (!visible || document.hidden || reduced.matches) return;
    const dt = Math.min((now - last) / 1000, 0.05); last = now; time += dt;
    if (dt > 0.026) slow++;
    if (++frames === 90) { if (slow > 30) quality = Math.max(0.35, quality * 0.7); slow = 0; frames = 0; }
    bl += (blend - bl) * Math.min(1, dt * 2);
    const b0 = blend; blend = bl; step(dt); applyScroll(); draw(); blend = b0;
    raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (reduced.matches) { applyScroll(); warm(10); draw(); return; } if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(root);
  document.addEventListener('visibilitychange', kick);
  new ResizeObserver(() => { resize(); if (reduced.matches) draw(); }).observe(canvas);
  sticky.addEventListener('pointermove', (e) => { const r = sticky.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; });
  reduced.addEventListener('change', () => { root.classList.toggle('still', reduced.matches); kick(); });
  root.classList.toggle('still', reduced.matches);
  resize(); warm(8); applyScroll(); draw(); kick();
}
