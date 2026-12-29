export {};
type V3 = [number, number, number];
type Cam = { t: V3; yaw: number; pitch: number; dist: number };
type Ln = { a: V3; b: V3; al: number; tone: number };
type Fc = { v: V3[]; al: number };
type Rot = { c: V3; r: number; axis: 'x' | 'y' | 'z'; a: number; w: number };
type Push = (w: V3, r: number, rgb: number[], a: number) => void;
type Sim = { flow: number; flowTarget: number; temp: number; quality: number };
type Scene = { lines: Ln[]; faces: Fc[]; rots: Rot[]; K: Cam[]; step(dt: number): void; emit(push: Push): void; reset(): void };
type Item = { d: number; k: 0 | 1 | 2; p: number[]; c: string; w?: number };

const TONES = ['210,190,125', '143,184,196', '232,150,100', '125,185,255'];
const CLEAN = [170, 226, 240], DIRTY = [226, 150, 98], FROST = [205, 238, 255], COOLANT = [125, 185, 255];
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const mixRgb = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

// One petal of the Zimintra logo, as offsets from the logo centre (SVG units, y down).
const PETAL: [number, number][] = [[-0.4, 0.93], [-0.28, 0.9], [0.2, 1.14], [0.5, 1.4], [0.83, 1.72], [0.4, 1.95], [-0.1, 1.8], [-0.4, 1.5]];

function builder() {
  const lines: Ln[] = [], faces: Fc[] = [], rots: Rot[] = [];
  const line = (a: V3, b: V3, al = 0.5, tone = 0) => lines.push({ a, b, al, tone });
  const poly = (pts: V3[], al = 0.5, tone = 0, close = false) => { for (let i = 0; i < pts.length - (close ? 0 : 1); i++) line(pts[i], pts[(i + 1) % pts.length], al, tone); };
  const box = (cx: number, cy: number, cz: number, sx: number, sy: number, sz: number, al = 0.55, fa = 0.07, tone = 0) => {
    const [x0, x1, y0, y1, z0, z1] = [cx - sx / 2, cx + sx / 2, cy - sy / 2, cy + sy / 2, cz - sz / 2, cz + sz / 2];
    const c: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
    [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([i, j]) => line(c[i], c[j], al, tone));
    if (fa) [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]].forEach((f) => faces.push({ v: f.map((i) => c[i]), al: fa }));
  };
  const ring = (c: V3, r: number, axis: 'x' | 'y', n = 14): V3[] =>
    Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return axis === 'x' ? [c[0], c[1] + Math.cos(a) * r, c[2] + Math.sin(a) * r] : [c[0] + Math.cos(a) * r, c[1], c[2] + Math.sin(a) * r]; });
  const cylinder = (c: V3, r: number, len: number, axis: 'x' | 'y', al = 0.55, n = 14) => {
    const h: V3 = axis === 'x' ? [len / 2, 0, 0] : [0, len / 2, 0];
    const A = ring([c[0] - h[0], c[1] - h[1], c[2] - h[2]], r, axis, n), B = ring([c[0] + h[0], c[1] + h[1], c[2] + h[2]], r, axis, n);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; line(A[i], A[j], al); line(B[i], B[j], al); line(A[i], B[i], al * 0.5); faces.push({ v: [A[i], A[j], B[j], B[i]], al: 0.06 }); }
  };
  const rotor = (c: V3, r: number, axis: 'x' | 'y' | 'z', w = 9) => rots.push({ c, r, axis, a: Math.random() * 6, w });
  return { lines, faces, rots, line, poly, box, ring, cylinder, rotor };
}
type B = ReturnType<typeof builder>;

function pathOf(pts: V3[], closed = false) {
  const p = closed ? [...pts, pts[0]] : pts;
  const cum = p.reduce<number[]>((a, q, i) => (i ? [...a, a[i - 1] + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1], q[2] - p[i - 1][2])] : [0]), []);
  const len = cum[cum.length - 1];
  const sample = (s: number) => {
    s = closed ? ((s % len) + len) % len : Math.max(0, Math.min(len - 0.001, s));
    let i = 0; while (i < p.length - 2 && cum[i + 1] < s) i++;
    const t = (s - cum[i]) / (cum[i + 1] - cum[i] || 1), a = p[i], b = p[i + 1];
    return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] as V3, t: [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as V3 };
  };
  return { len, sample };
}

function ventScene(sim: Sim): Scene {
  const b = builder();
  const { line, box, cylinder, ring, lines, faces } = b;
  for (let x = -10; x <= 15; x++) line([x, 0, -6], [x, 0, 6], 0.1, 1);
  for (let z = -6; z <= 6; z++) line([-10, 0, z], [15, 0, z], 0.1, 1);
  for (let x = -9; x <= -1; x++) line([x, 0, -3], [x, 4, -3], 0.07, 1);
  for (let y = 0; y <= 4; y++) line([-9, y, -3], [-1, y, -3], 0.07, 1);
  [[-9, 0], [-1, 0], [-1, 4], [-9, 4]].forEach(([x, y], i, a) => { const n = a[(i + 1) % 4]; line([x, y, -3], [n[0], n[1], -3], 0.3); });
  line([-9, 4, -3], [-9, 4, 3], 0.2); line([-1, 4, -3], [-1, 4, 3], 0.2); line([-9, 0, 3], [-9, 4, 3], 0.2); line([-9, 4, 3], [-1, 4, 3], 0.2);
  box(-5, 0.45, 0, 3.2, 0.9, 1.7, 0.6);
  cylinder([-5.8, 1.0, 0], 0.5, 0.2, 'y', 0.6); cylinder([-4.2, 1.0, 0], 0.5, 0.2, 'y', 0.6);
  {
    const bt: V3[] = [[-6.7, 2.6, -1.6], [-3.3, 2.6, -1.6], [-3.3, 2.6, 1.6], [-6.7, 2.6, 1.6]];
    const tp: V3[] = [[-5.35, 3.5, -0.35], [-4.65, 3.5, -0.35], [-4.65, 3.5, 0.35], [-5.35, 3.5, 0.35]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; line(bt[i], bt[j], 0.75); line(tp[i], tp[j], 0.6); line(bt[i], tp[i], 0.6); faces.push({ v: [bt[i], bt[j], tp[j], tp[i]], al: 0.1 }); }
    // grease filters: slatted panels inside the hood
    for (let x = -6.4; x <= -3.6; x += 0.28) line([x, 2.78, -1.25], [x, 2.78, 1.25], 0.35);
    for (let z = -1.25; z <= 1.26; z += 0.5) line([-6.4, 2.78, z], [-3.6, 2.78, z], 0.3);
    line([-6.4, 2.78, -1.25], [-3.6, 2.78, -1.25], 0.5); line([-6.4, 2.78, 1.25], [-3.6, 2.78, 1.25], 0.5);
  }
  const pts: V3[] = [];
  const corner: V3 = [-5, 6.5, 0], R = 1.3, END = 14;
  for (let y = 3.4; y < corner[1] - R; y += 0.1) pts.push([-5, y, 0]);
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * (Math.PI / 2); pts.push([-5 + R - Math.cos(a) * R, corner[1] - R + Math.sin(a) * R, 0]); }
  for (let x = -5 + R; x <= END; x += 0.1) pts.push([x, 6.5, 0]);
  const duct = pathOf(pts);
  const DR = 0.42;
  const gaps = [[-2.7, -0.3], [1.7, 3.3], [5.4, 10.6]];
  for (let s = 0; s < duct.len; s += 0.8) {
    const { p } = duct.sample(s);
    if (p[1] > 6 && gaps.some(([a, c]) => p[0] > a && p[0] < c)) continue;
    const t = duct.sample(Math.min(s + 0.8, duct.len - 0.01));
    const axis = Math.abs(t.p[0] - p[0]) > Math.abs(t.p[1] - p[1]) ? 'x' : 'y';
    const r1 = ring(p, DR, axis, 10), r2 = ring(t.p, DR, axis, 10);
    for (let i = 0; i < 10; i++) { const j = (i + 1) % 10; line(r1[i], r1[j], 0.4); line(r1[i], r2[i], 0.22); faces.push({ v: [r1[i], r1[j], r2[j], r2[i]], al: 0.035 }); }
  }
  box(-1.5, 6.5, 0, 2.4, 1.6, 1.6);
  for (let x = -2.4; x <= -0.6; x += 0.3) line([x, 5.8, 0.81], [x, 7.2, 0.81], 0.2);
  cylinder([2.5, 6.5, 0], 0.95, 1.5, 'x', 0.65, 16);
  b.rotor([2.5, 6.5, 0], 0.85, 'x', 9);
  // air handling unit: filter, heating coil, cooling coil, fan and controls
  box(8, 6.5, 0, 5.2, 2.2, 2.4);
  for (let y = 5.5; y <= 7.5; y += 0.25) line([5.95, y, -1.1], [5.95, y, 1.1], 0.3);
  for (let z = -1.1; z <= 1.11; z += 0.25) line([5.95, 5.45, z], [5.95, 7.55, z], 0.3);
  const coil = (x: number, tone: number) => { for (let y = 5.55; y < 7.45; y += 0.3) { line([x, y, -1.05], [x, y + 0.15, 1.05], 0.55, tone); line([x, y + 0.15, 1.05], [x, y + 0.3, -1.05], 0.55, tone); } };
  coil(7.1, 2); coil(8.3, 3);
  [6.6, 7.7, 8.9].forEach((x) => line([x, 5.4, -1.2], [x, 7.6, -1.2], 0.25));
  b.rotor([9.8, 6.5, 0], 0.7, 'x', 8);
  box(6.3, 5.9, 1.55, 0.8, 0.55, 0.3, 0.6, 0.12);
  line([6.3, 6.18, 1.55], [6.3, 6.5, 1.2], 0.4);
  // outlet louvres
  for (let i = 0; i < 4; i++) line([13.6 + i * 0.12, 6.0, -0.5], [13.6 + i * 0.12, 7.0, 0.5], 0.3);

  type P = { k: 0 | 1; p: V3; v: V3; s: number; a: number; r: number; life: number };
  let parts: P[] = [];
  const mobile = matchMedia('(max-width: 699px)').matches;
  const MAXK = mobile ? 90 : 170, MAXD = mobile ? 260 : 520;
  const dirt = (x: number, y: number) => {
    if (y < 6 || x < -2.7) return 1;
    if (x < -0.3) return 1 - 0.45 * ((x + 2.7) / 2.4);
    if (x < 5.4) return 0.55;
    if (x < 10.6) return 0.55 * (1 - (x - 5.4) / 5.2);
    return 0;
  };
  function step(dt: number) {
    const flow = sim.flow;
    const nk = parts.filter((p) => p.k === 0).length;
    let dcount = parts.length - nk;
    const cap = MAXK + (1 - flow) * 140;
    for (let n = 0; n < 26 * dt * sim.quality && nk + n < cap; n++) {
      const pan = Math.random() < 0.5 ? -5.8 : -4.2;
      parts.push({ k: 0, p: [pan + rnd(-0.35, 0.35), 1.15, rnd(-0.35, 0.35)], v: [rnd(-0.15, 0.15), rnd(0.7, 1.2), rnd(-0.15, 0.15)], s: 0, a: rnd(0, 6.28), r: rnd(0.05, 0.1), life: rnd(5, 9) });
    }
    const wantD = MAXD * sim.quality * Math.min(1, 0.25 + flow);
    const out: P[] = [];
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
        if (q.s < duct.len) out.push(q);
      }
    }
    parts = out;
    for (let n = 0; n < 40 * dt * flow * sim.quality && dcount < wantD; n++, dcount++) parts.push({ k: 1, p: [0, 0, 0], v: [0, 0, 0], s: 0, a: rnd(0, 6.28), r: rnd(0.04, 0.09), life: 0 });
  }
  function emit(push: Push) {
    for (const q of parts) {
      if (q.k === 0) { push(q.p, q.r, DIRTY, Math.min(0.55, q.life / 3)); continue; }
      const { p, t } = duct.sample(q.s);
      const L = Math.hypot(t[0], t[1], t[2]) || 1;
      let n1: V3 = [t[1] / L, -t[0] / L, 0]; const nl = Math.hypot(n1[0], n1[1]) || 1; n1 = [n1[0] / nl, n1[1] / nl, 0];
      const rad = DR * 0.7 * (0.3 + 0.7 * Math.sqrt((q.a % 1) + 0.001));
      const ca = Math.cos(q.a * 7), sa = Math.sin(q.a * 7);
      push([p[0] + n1[0] * ca * rad, p[1] + n1[1] * ca * rad, p[2] + sa * rad], q.r, mixRgb(CLEAN, DIRTY, dirt(p[0], p[1])), 0.85);
    }
  }
  const K: Cam[] = [
    { t: [3.2, 3.8, 0], yaw: -0.55, pitch: 0.2, dist: 20.5 },
    { t: [-5, 2.6, 0], yaw: -0.6, pitch: 0.1, dist: 8.5 },
    { t: [-5, 2.7, 0], yaw: -0.35, pitch: -0.1, dist: 6.5 },
    { t: [-4.2, 5.2, 0], yaw: -0.95, pitch: 0.12, dist: 9.5 },
    { t: [-1.5, 6.5, 0], yaw: -0.7, pitch: 0.16, dist: 8.5 },
    { t: [2.5, 6.5, 0], yaw: -1.15, pitch: 0.1, dist: 7.5 },
    { t: [8, 6.5, 0], yaw: -0.65, pitch: 0.18, dist: 10 },
    { t: [13, 6.6, 0], yaw: -0.4, pitch: 0.1, dist: 12 },
  ];
  return { lines, faces, rots: b.rots, K, step, emit, reset: () => { parts = []; for (let i = 0; i < 160; i++) step(0.05); } };
}

function coolScene(sim: Sim): Scene {
  const b = builder();
  const { line, poly, box, lines, faces } = b;
  // shell: floor, back wall and room outline
  for (let x = -16; x <= 14; x++) line([x, 0, -7], [x, 0, 7], 0.09, 1);
  for (let z = -7; z <= 7; z++) line([-16, 0, z], [14, 0, z], 0.09, 1);
  poly([[-12, 0, -5], [12, 0, -5], [12, 3.4, -5], [-12, 3.4, -5]], 0.22, 0, true);
  poly([[-12, 0, 5], [-12, 3.4, 5], [-12, 3.4, -5]], 0.18);
  poly([[-12, 3.4, 5], [-3, 3.4, 5], [-3, 3.4, -5]], 0.16);
  line([-12, 0, 5], [-3, 0, 5], 0.18); line([-3, 0, 5], [-3, 3.4, 5], 0.18); line([-3, 0, -5], [-3, 3.4, -5], 0.22);
  line([-3, 0, 1.2], [-3, 3.4, 1.2], 0.2); line([-3, 2.5, 1.2], [-3, 2.5, 3.2], 0.12); // kitchen doorway
  poly([[-3, 3.4, -5], [5.4, 3.4, -5]], 0.18);
  for (let x = -12; x <= 12; x += 1) line([x, 0.01, -5], [x, 3.4, -5], 0.04, 1);
  // dining hall: tables
  [[-10, -2.5], [-10, 2], [-5.4, -2.8], [-5.4, 2.6]].forEach(([x, z]) => { box(x, 0.4, z, 1.3, 0.08, 1.3, 0.35, 0.05); line([x - 0.5, 0, z - 0.5], [x - 0.5, 0.4, z - 0.5], 0.25); line([x + 0.5, 0, z + 0.5], [x + 0.5, 0.4, z + 0.5], 0.25); });
  // ceiling cassette air conditioner
  box(-7.5, 3.25, 0, 1.7, 0.3, 1.7, 0.7, 0.1);
  box(-7.5, 3.08, 0, 1.2, 0.04, 1.2, 0.5, 0);
  line([-7.5, 3.06, -0.6], [-7.5, 3.06, 0.6], 0.4); line([-8.1, 3.06, 0], [-6.9, 3.06, 0], 0.4);
  // outdoor unit on the outside of the left wall, with the logo fan
  box(-13.2, 3.0, 0, 1.6, 1.5, 1.1, 0.7, 0.09);
  b.rotor([-14.02, 3.0, 0], 0.55, 'x', 8);
  const acPipe: V3[] = [[-7.5, 3.4, 0.09], [-7.5, 3.8, 0.09], [-13.2, 3.8, 0.09], [-13.2, 3.7, 0.09], [-13.2, 3.7, -0.09], [-13.2, 3.8, -0.09], [-7.5, 3.8, -0.09], [-7.5, 3.4, -0.09]];
  poly(acPipe.slice(0, 4), 0.6, 3); poly(acPipe.slice(4), 0.6, 3);
  // kitchen
  const cabinet = (cx: number, shelves: number) => {
    const z0 = -2.4, z1 = -1.2, y1 = 1.9, hw = 0.75;
    box(cx, y1 / 2, (z0 + z1) / 2, hw * 2, y1, z1 - z0, 0.6, 0.06);
    for (let i = 1; i <= shelves; i++) {
      const y = (i * y1) / (shelves + 1) - 0.1;
      poly([[cx - hw + 0.08, y, z0 + 0.08], [cx + hw - 0.08, y, z0 + 0.08], [cx + hw - 0.08, y, z1 - 0.06], [cx - hw + 0.08, y, z1 - 0.06]], 0.4, 1, true);
      for (let k = 0; k < 3; k++) box(cx - 0.45 + k * 0.45, y + 0.12, z0 + 0.5 + (k % 2) * 0.25, 0.3, 0.22, 0.3, 0.45, 0.08, k === 1 ? 3 : 0);
    }
    const ang = 1.75, hx = cx - hw, fx = hx + Math.cos(ang) * hw * 2, fz = z1 + Math.sin(ang) * hw * 2;
    const door: V3[] = [[hx, 0.02, z1], [fx, 0.02, fz], [fx, y1 - 0.02, fz], [hx, y1 - 0.02, z1]];
    poly(door, 0.7, 0, true); faces.push({ v: door, al: 0.09 });
    box(cx, 1.72, (z0 + z1) / 2 - 0.1, 1.0, 0.16, 0.55, 0.65, 0.1, 3); // evaporator
    box(cx, 2.2, (z0 + z1) / 2, 1.4, 0.45, 1.0, 0.6, 0.08); // condensing unit
    b.rotor([cx, 2.2, z1 + 0.02], 0.17, 'z', 10);
    return [[cx + 0.5, 1.65, -1.8], [cx + 0.5, 0.25, -1.8], [cx - 0.5, 0.25, -1.8], [cx - 0.5, 1.65, -1.8]] as V3[];
  };
  const fridgeAir = cabinet(0.2, 3), freezerAir = cabinet(3.8, 4);
  const refLoop = (cx: number): V3[] => [[cx + 0.4, 1.8, -1.85], [cx + 0.4, 2.15, -1.85], [cx - 0.3, 2.15, -1.85], [cx - 0.3, 1.8, -1.85]];
  // cold room
  box(9.2, 1.5, -1.5, 5.6, 3.0, 6.0, 0.5, 0.045);
  for (let lvl = 0; lvl < 3; lvl++) { const y = 0.4 + lvl * 0.75; poly([[6.9, y, -4.3], [11.5, y, -4.3]], 0.4, 1); for (let k = 0; k < 6; k++) box(7.3 + k * 0.75, y + 0.2, -4.0, 0.5, 0.3, 0.45, 0.4, 0.07, k % 3 === 1 ? 3 : 0); }
  line([6.9, 0, -4.3], [6.9, 2.2, -4.3], 0.4); line([11.5, 0, -4.3], [11.5, 2.2, -4.3], 0.4);
  box(9.2, 2.35, -4.05, 2.8, 0.7, 0.6, 0.65, 0.1, 3);
  b.rotor([8.5, 2.35, -3.74], 0.27, 'z', 9); b.rotor([9.9, 2.35, -3.74], 0.27, 'z', 9);
  box(11.75, 1.5, -1.2, 0.12, 0.2, 0.16, 0.7, 0.2, 2); // temperature sensor
  line([6.45, 0, 1.5], [6.45, 2.4, 1.5], 0.6); line([7.6, 0, 1.5], [7.6, 2.4, 1.5], 0.6); line([6.45, 2.4, 1.5], [7.6, 2.4, 1.5], 0.6); // door
  box(9.2, 0.55, 3.3, 1.6, 1.1, 1.2, 0.7, 0.09); // condensing unit outside
  b.rotor([9.2, 0.62, 3.92], 0.4, 'z', 8);
  const crPipe: V3[] = [[8.3, 2.7, -4.05], [8.3, 3.2, -4.05], [8.3, 3.2, 3.3], [8.3, 1.0, 3.3]];
  poly(crPipe, 0.6, 3); poly(crPipe.map(([x, y, z]) => [x + 0.15, y, z] as V3), 0.6, 3);
  const crAir: V3[] = [[9.2, 2.1, -3.6], [9.2, 2.1, 0.9], [9.2, 0.35, 0.9], [9.2, 0.35, -3.6]];

  type L = { path: ReturnType<typeof pathOf>; n: number; speed: number; kind: 'air' | 'ref'; frost: boolean; jit: V3 };
  const mk = (pts: V3[], n: number, speed: number, kind: 'air' | 'ref', frost: boolean, jit: V3): L => ({ path: pathOf(pts, true), n, speed, kind, frost, jit });
  const loops: L[] = [
    mk(acPipe, 22, 1.6, 'ref', false, [0.04, 0.04, 0.04]),
    mk(fridgeAir, 22, 1.1, 'air', false, [0.35, 0.1, 0.35]),
    mk(refLoop(0.2), 8, 0.8, 'ref', false, [0.04, 0.04, 0.04]),
    mk(freezerAir, 22, 1.0, 'air', true, [0.35, 0.1, 0.35]),
    mk(refLoop(3.8), 8, 0.8, 'ref', false, [0.04, 0.04, 0.04]),
    mk(crAir, 46, 1.6, 'air', true, [1.4, 0.2, 0.2]),
    mk(crPipe.concat([...crPipe].reverse().map(([x, y, z]) => [x + 0.15, y, z] as V3)), 24, 2.2, 'ref', false, [0.03, 0.03, 0.03]),
  ];
  type Q = { l: number; s: number; j: V3 };
  const qs: Q[] = loops.flatMap((l, li) => Array.from({ length: l.n }, (_, i) => ({ l: li, s: (i / l.n) * l.path.len, j: [rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)] as V3 })));
  type Pl = { p: V3; v: V3; life: number; max: number };
  let plumes: Pl[] = [];
  function step(dt: number) {
    for (const q of qs) q.s += dt * loops[q.l].speed * (0.08 + 0.92 * sim.flow);
    for (let n = 0; n < 16 * dt * sim.flow * sim.quality; n++) {
      const a = rnd(0, 6.283), sp = rnd(0.9, 1.5);
      plumes.push({ p: [-7.5 + Math.cos(a) * 0.5, 3.05, Math.sin(a) * 0.5], v: [Math.cos(a) * sp, rnd(-1.1, -0.5), Math.sin(a) * sp], life: 0, max: rnd(2, 3.2) });
    }
    plumes = plumes.filter((q) => {
      q.life += dt; q.p[0] += q.v[0] * dt; q.p[1] += q.v[1] * dt; q.p[2] += q.v[2] * dt;
      q.v[0] *= 1 - dt * 0.5; q.v[2] *= 1 - dt * 0.5;
      if (q.p[1] < 0.15) { q.p[1] = 0.15; q.v[1] = 0; }
      return q.life < q.max;
    });
  }
  function emit(push: Push) {
    for (const q of qs) {
      const l = loops[q.l], { p } = l.path.sample(q.s);
      const w: V3 = [p[0] + q.j[0] * l.jit[0], p[1] + q.j[1] * l.jit[1], p[2] + q.j[2] * l.jit[2]];
      if (l.kind === 'ref') push(w, 0.07, COOLANT, 0.35 + 0.55 * sim.flow);
      else push(w, 0.07, mixRgb(l.frost ? FROST : CLEAN, DIRTY, sim.temp), 0.85);
    }
    for (const q of plumes) push(q.p, 0.09 + q.life * 0.03, mixRgb(CLEAN, DIRTY, sim.temp), 0.6 * (1 - q.life / q.max));
  }
  const K: Cam[] = [
    { t: [-0.5, 1.2, -0.5], yaw: -0.4, pitch: 0.48, dist: 31 },
    { t: [-10, 2.6, 0], yaw: -0.95, pitch: 0.16, dist: 14.5 },
    { t: [0.2, 1.0, -1.6], yaw: -0.45, pitch: 0.15, dist: 7.8 },
    { t: [3.8, 1.0, -1.6], yaw: -0.45, pitch: 0.15, dist: 7.8 },
    { t: [9.2, 1.4, -0.5], yaw: -0.4, pitch: 0.22, dist: 14 },
  ];
  return { lines, faces, rots: b.rots, K, step, emit, reset: () => { plumes = []; for (let i = 0; i < 100; i++) step(0.05); } };
}

function init(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('.air-canvas')!;
  const ctx = canvas.getContext('2d')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const view = root.querySelector<HTMLElement>('.air-view')!;
  const tag = root.querySelector<HTMLElement>('.tag3d')!;
  const hud = root.querySelector<HTMLElement>('.hud')!;
  const hudVal = hud.querySelector<HTMLElement>('b')!;
  const sw = root.querySelector<HTMLButtonElement>('.stop-switch')!;
  const stopMsg = root.querySelector<HTMLElement>('.stop-msg')!;
  const stopTxt = stopMsg.querySelector<HTMLElement>('p')!;
  const swText = sw.querySelector<HTMLElement>('.switch-text')!;
  const dotsEl = root.querySelector<HTMLElement>('.dots')!;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('.branch-tab')];
  const panels = [...root.querySelectorAll<HTMLElement>('.branch-panel')];

  const sim: Sim = { flow: 1, flowTarget: 1, temp: 0, quality: 1 };
  const scenes = { vent: ventScene(sim), cool: coolScene(sim) };
  type Key = keyof typeof scenes;
  let branch: Key = 'vent';
  const stageOf: Record<Key, number> = { vent: 0, cool: 0 };
  const steps = (k: Key) => [...root.querySelectorAll<HTMLElement>(`.branch-panel[data-branch=${k}] .air-step`)];

  const mixC = (a: Cam, c: Cam, t: number): Cam => ({ t: a.t.map((v, i) => v + (c.t[i] - v) * t) as V3, yaw: a.yaw + (c.yaw - a.yaw) * t, pitch: a.pitch + (c.pitch - a.pitch) * t, dist: a.dist + (c.dist - a.dist) * t });
  let cam: Cam = { ...scenes.vent.K[0], t: [...scenes.vent.K[0].t] as V3 };
  const goal = () => scenes[branch].K[stageOf[branch]];

  let W = 0, H = 0, dpr = 1, F = 800;
  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  }

  let mx = 0.5, my = 0.5, time = 0;
  let camPos: V3 = [0, 0, 0], yawC = 0, pitchC = 0, ox = 0, oy = 0;
  const proj = (p: V3): [number, number, number] | null => {
    const x = p[0] - camPos[0], y = p[1] - camPos[1], z = p[2] - camPos[2];
    const cy = Math.cos(yawC), sy = Math.sin(yawC), cp = Math.cos(pitchC), sp = Math.sin(pitchC);
    const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
    const y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
    const d = -z2;
    if (d < 0.5) return null;
    return [ox + (F * x1) / d, oy - (F * y1) / d, d];
  };
  const fadeAt = (d: number) => Math.max(0, Math.min(1, 1.5 - d / 46));

  function draw() {
    const sc = scenes[branch];
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const sway = reduced.matches ? 0 : Math.sin(time * 0.15) * 0.07;
    yawC = cam.yaw + sway + (mx - 0.5) * 0.3; pitchC = cam.pitch + (my - 0.5) * 0.1;
    const cp = Math.cos(pitchC), sp = Math.sin(pitchC);
    camPos = [cam.t[0] + Math.sin(yawC) * cam.dist * cp, cam.t[1] + sp * cam.dist, cam.t[2] + Math.cos(yawC) * cam.dist * cp];
    F = Math.min(W * 1.25, H * 1.05);
    ox = W * 0.5; oy = H * 0.55;
    const items: Item[] = [];
    for (const l of sc.lines) {
      const a = proj(l.a), c = proj(l.b);
      if (!a || !c) continue;
      const d = (a[2] + c[2]) / 2, al = l.al * fadeAt(d);
      if (al > 0.01) items.push({ d, k: 0, p: [a[0], a[1], c[0], c[1]], c: `rgba(${TONES[l.tone]},${al})`, w: l.tone === 1 ? 1 : 1.2 });
    }
    for (const f of sc.faces) {
      const pts = f.v.map(proj);
      if (pts.some((q) => !q)) continue;
      const d = pts.reduce((s, q) => s + q![2], 0) / pts.length;
      items.push({ d, k: 1, p: pts.flatMap((q) => [q![0], q![1]]), c: `rgba(199,174,106,${f.al * fadeAt(d)})` });
    }
    // logo-shaped rotors: eight petals
    for (const r of sc.rots) {
      const stalled = sim.flow < 0.3;
      for (let i = 0; i < 8; i++) {
        const a0 = r.a + (i * Math.PI) / 4, ca = Math.cos(a0), sa = Math.sin(a0);
        const pts = PETAL.map(([dx, dy]) => {
          const u = (dx * ca - -dy * sa) / 1.95, v = (dx * sa + -dy * ca) / 1.95;
          const w: V3 = r.axis === 'x' ? [r.c[0], r.c[1] + v * r.r, r.c[2] + u * r.r] : r.axis === 'y' ? [r.c[0] + u * r.r, r.c[1], r.c[2] + v * r.r] : [r.c[0] + u * r.r, r.c[1] + v * r.r, r.c[2]];
          return proj(w);
        });
        if (pts.some((q) => !q)) continue;
        items.push({ d: pts[0]![2] - 0.15, k: 1, p: pts.flatMap((q) => [q![0], q![1]]), c: stalled ? 'rgba(255,106,85,0.7)' : `rgba(224,200,130,${0.78 * fadeAt(pts[0]![2]) + 0.1})` });
      }
    }
    sc.emit((w, r, rgb, a) => {
      const s = proj(w);
      if (s) items.push({ d: s[2], k: 2, p: [s[0], s[1], (r * F) / s[2]], c: `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a * fadeAt(s[2])})` });
    });
    items.sort((a, c) => c.d - a.d);
    for (const it of items) {
      if (it.k === 0) { ctx.strokeStyle = it.c; ctx.lineWidth = it.w!; ctx.beginPath(); ctx.moveTo(it.p[0], it.p[1]); ctx.lineTo(it.p[2], it.p[3]); ctx.stroke(); }
      else if (it.k === 1) { ctx.fillStyle = it.c; ctx.beginPath(); ctx.moveTo(it.p[0], it.p[1]); for (let i = 2; i < it.p.length; i += 2) ctx.lineTo(it.p[i], it.p[i + 1]); ctx.closePath(); ctx.fill(); }
      else { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = it.c; ctx.beginPath(); ctx.arc(it.p[0], it.p[1], Math.max(0.8, it.p[2]), 0, 6.2832); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
    }
    const el = steps(branch)[stageOf[branch]];
    const anchor = el?.dataset.anchor;
    const s = anchor && !reduced.matches ? proj(anchor.split(',').map(Number) as V3) : null;
    tag.classList.toggle('on', !!s);
    if (s) tag.style.transform = `translate(${Math.max(40, Math.min(W - 40, s[0]))}px, ${Math.max(40, Math.min(H - 20, s[1]))}px)`;
    hudVal.textContent = temperature(el);
  }
  function temperature(el?: HTMLElement) {
    if (!el || el.dataset.t0 === undefined) return '';
    const v = Math.round(+el.dataset.t0 + (+el.dataset.t1! - +el.dataset.t0) * sim.temp);
    return `${v < 0 ? '−' : v > 0 ? '+' : ''}${Math.abs(v)} °C`;
  }

  function show() {
    const list = steps(branch), cur = stageOf[branch];
    list.forEach((s, i) => s.classList.toggle('on', i === cur));
    dotsEl.replaceChildren(...list.map((s, i) => {
      const bt = document.createElement('button');
      bt.type = 'button'; bt.className = i === cur ? 'now' : ''; bt.setAttribute('aria-label', s.dataset.name!); bt.title = s.dataset.name!;
      if (i === cur) bt.setAttribute('aria-current', 'step');
      bt.innerHTML = '<span></span>'; bt.addEventListener('click', () => go(i));
      return bt;
    }));
    const el = list[cur];
    tag.textContent = el.dataset.name!;
    hud.hidden = el.dataset.t0 === undefined;
    stopTxt.textContent = el.dataset.cons!;
    if (reduced.matches) draw();
  }
  function go(i: number) {
    const n = steps(branch).length;
    stageOf[branch] = (i + n) % n;
    show();
  }
  function setBranch(k: Key) {
    branch = k;
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.branch === k)));
    panels.forEach((p) => (p.hidden = p.dataset.branch !== k));
    root.dataset.branch = k;
    swText.textContent = root.dataset[k === 'vent' ? 'swVent' : 'swCool']!;
    cam = mixC(cam, goal(), 0.35);
    scenes[k].reset();
    show();
    if (reduced.matches) { cam = { ...goal(), t: [...goal().t] as V3 }; settle(); }
  }
  tabs.forEach((t) => t.addEventListener('click', () => { setBranch(t.dataset.branch as Key); (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: 'service_branch_select', branch: t.dataset.branch }); }));
  root.querySelector('.air-prev')!.addEventListener('click', () => go(stageOf[branch] - 1));
  root.querySelector('.air-next')!.addEventListener('click', () => go(stageOf[branch] + 1));

  function settle() {
    sim.flow = sim.flowTarget; sim.temp = sim.flow < 0.5 ? 1 : 0;
    scenes[branch].reset(); draw();
  }
  sw.addEventListener('click', () => {
    const stopped = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(stopped));
    root.classList.toggle('is-stopped', stopped);
    stopMsg.hidden = !stopped;
    sim.flowTarget = stopped ? 0.06 : 1;
    if (stopped && branch === 'vent' && stageOf.vent === 0) go(1);
    if (reduced.matches) { cam = { ...goal(), t: [...goal().t] as V3 }; settle(); }
  });

  let visible = true, last = 0, raf = 0, slow = 0, frames = 0;
  const frame = (now: number) => {
    raf = 0;
    if (!visible || document.hidden || reduced.matches) return;
    const dt = Math.min((now - last) / 1000, 0.05); last = now; time += dt;
    if (dt > 0.026) slow++;
    if (++frames === 90) { if (slow > 30) sim.quality = Math.max(0.35, sim.quality * 0.7); slow = 0; frames = 0; }
    sim.flow += (sim.flowTarget - sim.flow) * Math.min(1, dt * 1.6);
    sim.temp += ((sim.flow < 0.5 ? 1 : 0) - sim.temp) * Math.min(1, dt * (sim.flow < 0.5 ? 0.12 : 0.6));
    const sc = scenes[branch];
    sc.rots.forEach((r) => (r.a += dt * r.w * sim.flow));
    cam = mixC(cam, goal(), 1 - Math.exp(-dt * 2.6));
    sc.step(dt); draw();
    raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (reduced.matches) { cam = { ...goal(), t: [...goal().t] as V3 }; settle(); return; } if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(root);
  document.addEventListener('visibilitychange', kick);
  new ResizeObserver(() => { resize(); if (reduced.matches) draw(); }).observe(canvas);
  view.addEventListener('pointermove', (e) => { const r = view.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; });
  reduced.addEventListener('change', () => { root.classList.toggle('still', reduced.matches); kick(); });
  root.classList.add('ready');
  root.classList.toggle('still', reduced.matches);
  resize();
  setBranch('vent');
  scenes.vent.reset();
  draw(); kick();
}

const root = document.querySelector<HTMLElement>('.air');
if (root) init(root);
