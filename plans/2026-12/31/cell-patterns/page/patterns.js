// Mock of a pattern library: each pattern says where cells go and which colour each gets. It never touches the outline.
import { random, inside, regionArea, voronoi, clipToRegion, centroid, area } from './engine/index.js';
import { field } from './engine/follow.js';

const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
// what every pattern works with: size s of an average cell, distance to the edge, a random generator
const ground = (region, w, h, count, seed) => {
  const s = Math.sqrt(regionArea(region) / count), f = field(region), rnd = random(seed * 7919 + 13);
  const near = (x, y, r = s * 0.6) => f.dist(x, y) > -r && x > -r && y > -r && x < w + r && y < h + r;
  let deep = 0; for (const n of f.nodes) deep = Math.max(deep, n[0]);
  return { region, w, h, s, rnd, near, deep, dist: f.dist, thick: f.thick, ins: (x, y) => inside([x, y], region) };
};
// free places, best of several tries; size(x, y) is the wanted relative size; sx stretches the cells sideways
const free = (g, count, { size = () => 1, tries = 8, steps = 1, sx = 1, keep = [] } = {}) => {
  const { rnd, w, h, ins } = g, pts = [...keep]; let least = Infinity;
  for (let i = 0; i < 400; i++) { const x = rnd() * w, y = rnd() * h; if (ins(x, y)) least = Math.min(least, size(x, y)); }
  const one = () => { for (let k = 0; k < 600; k++) { const x = rnd() * w, y = rnd() * h; if (ins(x, y) && rnd() < (least / size(x, y)) ** 2) return [x, y]; } return null; };
  while (pts.length < count + keep.length) {
    let best = null, bd = -1;
    for (let t = 0; t < tries; t++) { const p = one(); if (!p) continue; let d = Infinity; for (const q of pts) d = Math.min(d, ((q[0] - p[0]) / sx) ** 2 + ((q[1] - p[1]) * sx) ** 2); d /= size(p[0], p[1]) ** 2; if (d > bd) { bd = d; best = p; } }
    if (!best) break; pts.push(best);
  }
  // even out in stretched space; kept centres stay
  let out = pts; const st = g.region.map((r) => r.map(([x, y]) => [x / sx, y * sx]));
  for (let k = 0; k < steps; k++) { const v = voronoi(out.map(([x, y]) => [x / sx, y * sx]), w / sx, h * sx); out = out.map((p, i) => { if (i < keep.length || v[i].length < 3) return p; const c = clipToRegion(v[i], st); if (!c.length) return p; const q = centroid(c), z = [q[0] * sx, q[1] / sx]; return ins(z[0], z[1]) ? [z[0] * 0.7 + p[0] * 0.3, z[1] * 0.7 + p[1] * 0.3] : p; }); }
  return out;
};
// rows: pitch across and down, every second one shifted
const rows = (g, dx, dy, { shift = 0.5, jit = 0, map = (x, y) => [x, y] } = {}) => {
  const out = [], nx = Math.ceil(g.w / dx) + 4, ny = Math.ceil(g.h / dy) + 4;
  for (let j = -2; j < ny; j++) for (let i = -2; i < nx; i++) {
    const c = Math.round(g.w / 2 / dx), r = Math.round(g.h / 2 / dy), x = g.w / 2 + (i - c + (Math.abs(j - r) % 2 ? shift : 0)) * dx + (g.rnd() - 0.5) * jit * dx, y = g.h / 2 + (j - r) * dy + (g.rnd() - 0.5) * jit * dy, p = map(x, y, i - c, j - r);
    if (p && g.near(p[0], p[1], Math.max(dx, dy) * 0.55)) out.push([p[0], p[1], i - c, j - r]);
  }
  return out;
};
const pick = (g, n) => Math.floor(g.rnd() * n) % n;
const list = (pts, c) => pts.map((p, i) => ({ x: p[0], y: p[1], c: typeof c === 'function' ? c(p, i) : c }));
// soft hills of random height, for sizes that vary from place to place
const hills = (g, n = 7) => { const k = Array.from({ length: n }, () => [g.rnd() * g.w, g.rnd() * g.h, 0.3 + g.rnd()]), r = Math.hypot(g.w, g.h) / 5; return (x, y) => { let v = 0; for (const [a, b, m] of k) v = Math.max(v, m * Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (r * r))); return clamp(v); }; };

// group, title, what it changes in words, cells, bars and rim as part of the cell size, roundness, colours, colour between the cells, places
export const PATTERNS = [
  { id: 'giraffe', group: 0, t: 'Giraffe', how: 'Large, sharp patches in the middle, smaller ones towards the edge.', n: 62, gap: 0.15, rim: 0, round: 16, col: ['#8d4a1f', '#a65a2a', '#b86c33', '#7b3f1b'], bar: '#f4dfb6',
    go: (g, n) => list(free(g, n, { size: (x, y) => 0.55 + 0.75 * clamp(g.dist(x, y) / g.deep), steps: 1, tries: 6 }), () => pick(g, 4)) },
  { id: 'turtle', group: 0, t: 'Sea turtle', how: 'Big plates in the middle, one row of small plates all around the edge.', n: 48, gap: 0.09, rim: 0.05, round: 14, col: ['#3f7d5c', '#4f9470', '#64a87f', '#a08f3e', '#8c7c33'], bar: '#f0e6b8',
    go: (g, n) => {
      const a = g.s * 0.62, ring = [], per = [];
      for (const r of g.region) { const lens = r.map((p, i) => Math.hypot(r[(i + 1) % r.length][0] - p[0], r[(i + 1) % r.length][1] - p[1])), L = lens.reduce((x, y) => x + y, 0), m = Math.max(3, Math.round(L / a)); let k = 0, at = 0;
        for (let i = 0; i < m; i++) { const t = (i + 0.5) * L / m; while (k < r.length - 1 && at + lens[k] < t) at += lens[k++]; const p = r[k], q = r[(k + 1) % r.length], u = (t - at) / (lens[k] || 1), dx = (q[0] - p[0]) / (lens[k] || 1), dy = (q[1] - p[1]) / (lens[k] || 1); for (const s of [1, -1]) { const z = [p[0] + (q[0] - p[0]) * u - dy * s * a * 0.42, p[1] + (q[1] - p[1]) * u + dx * s * a * 0.42]; if (g.ins(...z) && g.dist(...z) > a * 0.25 && !ring.some((o) => Math.hypot(o[0] - z[0], o[1] - z[1]) < a * 0.5)) ring.push(z); } } }
      const wide = g.w >= g.h, big = g.s * 1.75, L = wide ? g.w : g.h, m = Math.max(1, Math.round((L - 2 * a) / big)), dx = (L - 2 * a) / m, dy = dx * 0.88, mid = rows({ ...g, w: wide ? g.w : g.h, h: wide ? g.h : g.w, near: () => true }, dx, dy).map(([x, y]) => wide ? [x, y] : [y, x]).filter(([x, y]) => g.dist(x, y) > a * 1.15);
      return [...list(mid, () => pick(g, 3)), ...list(ring, (p, i) => 3 + i % 2)];
    } },
  { id: 'crocodile', group: 0, t: 'Crocodile', how: 'Square plates in straight rows along the back, small pebbles at both sides.', n: 150, gap: 0.12, rim: 0.05, round: 34, col: ['#46532c', '#566535', '#6f7d43', '#8f9a5b', '#b3b47d'], bar: '#1d2414',
    go: (g, n) => {
      const wide = g.w >= g.h, L = wide ? g.w : g.h, H = (wide ? g.h : g.w) / 2, out = [], size = (v) => g.s * (1.75 - 1.25 * clamp(v * 1.25) ** 0.8);
      for (const side of [1, -1]) { let y = size(0) / 2, r = 0; while (y < H + g.s) { const v = clamp(y / H), p = size(v), k = r < 2 ? 0 : 0.5 * (r % 2), jit = r < 2 ? 0.05 : 0.3, m = Math.round(L / p) + 2; for (let i = -1; i < m; i++) { const x = L / 2 + (i - Math.floor(m / 2) + k) * p * (r < 2 ? 1 : 1.05) + (g.rnd() - 0.5) * p * jit, z = H + side * (y + (g.rnd() - 0.5) * p * jit), q = wide ? [x, z] : [z, x]; if (g.near(q[0], q[1], p * 0.5)) out.push({ x: q[0], y: q[1], c: Math.min(4, Math.floor(v * 4 + g.rnd() * 1.1)) }); } y += (p + size(clamp((y + p) / H))) / 2; r++; } }
      return out;
    } },
  { id: 'leopard', group: 0, t: 'Leopard', how: 'Rings of small dark cells around a brown one, plain fur between them.', n: 210, gap: 0.09, rim: 0, round: 70, col: ['#c07f35', '#2b1a10', '#e9bd72'], bar: '#e9bd72',
    go: (g, n) => {
      const R = free(g, Math.round(n / 8), { tries: 14, steps: 5 }), r = Math.sqrt(regionArea(g.region) / R.length) * 0.25, out = [], fur = [];
      for (const [x, y] of R) { out.push({ x, y, c: 0 }); const k = 5, t0 = g.rnd() * TAU, miss = pick(g, k + 1); for (let i = 0; i < k; i++) { const t = t0 + (i + (g.rnd() - 0.5) * 0.25) / k * TAU, p = [x + Math.cos(t) * r, y + Math.sin(t) * r]; if (g.near(p[0], p[1], r * 0.3)) out.push({ x: p[0], y: p[1], c: i === miss ? 2 : 1 }); } for (let i = 0; i < 9; i++) { const t = i / 9 * TAU; fur.push([x + Math.cos(t) * r * 1.85, y + Math.sin(t) * r * 1.85]); } }
      for (const p of [...fur, ...Array.from({ length: n * 6 }, () => [g.rnd() * g.w, g.rnd() * g.h])]) if (g.near(p[0], p[1], r * 0.3) && !out.some((q) => Math.hypot(q.x - p[0], q.y - p[1]) < r * 0.8)) out.push({ x: p[0], y: p[1], c: 2 });
      return out;
    } },
  { id: 'ladybird', group: 0, t: 'Ladybird', how: 'A few large round spots on a plain ground.', n: 90, gap: 0.05, rim: 0, round: 100, col: ['#1a1413', '#cf2a1e'], bar: '#cf2a1e',
    go: (g, n) => {
      const m = Math.max(3, Math.round(n / 9)), R = g.s * 1.05, spots = [];
      for (let k = 0; k < 5000 && spots.length < m; k++) { const x = g.rnd() * g.w, y = g.rnd() * g.h; if (g.ins(x, y) && g.dist(x, y) > R * 0.9 && !spots.some((o) => Math.hypot(o[0] - x, o[1] - y) < R * 3)) spots.push([x, y]); }
      const out = list(spots, 0); for (const [x, y] of spots) for (let i = 0; i < 12; i++) out.push({ x: x + Math.cos(i / 12 * TAU) * R * 1.9, y: y + Math.sin(i / 12 * TAU) * R * 1.9, c: 1 });
      for (let i = 0; i < 700; i++) { const x = g.rnd() * g.w, y = g.rnd() * g.h; if (g.ins(x, y) && !out.some((o) => Math.hypot(o.x - x, o.y - y) < (o.c ? R * 0.9 : R * 1.9))) out.push({ x, y, c: 1 }); }
      return out;
    } },
  { id: 'snake', group: 0, t: 'Snake', how: 'Small diamond scales in shifted rows. Dark diamonds run along the middle.', n: 260, gap: 0.09, rim: 0.03, round: 22, col: ['#d9bf83', '#4a3321', '#f3e6bd', '#a57f4a'], bar: '#241a12',
    go: (g) => { const wide = g.w >= g.h, dx = g.s * 1.25, dy = g.s * 0.72, T = g.s * 7.5; return rows(g, wide ? dx : dy * 2, wide ? dy : dx / 2).map(([x, y]) => { const u = wide ? x - g.w / 2 : y - g.h / 2, v = wide ? y - g.h / 2 : x - g.w / 2, t = Math.abs(((u / T) % 1 + 1.5) % 1 - 0.5) * T, d = t + Math.abs(v) * 1.05, e = Math.abs(T / 2 - t) + Math.abs(Math.abs(v) - T * 0.52) * 1.05; return { x, y, c: d < T * 0.3 ? 1 : d < T * 0.4 ? 2 : e < T * 0.17 ? 3 : 0 }; }); } },
  { id: 'fish', group: 0, t: 'Fish scales', how: 'Shifted rows of scales. They get smaller to one side and lighter below.', n: 170, gap: 0.07, rim: 0.03, round: 62, col: ['#1f6f8b', '#2b8ea6', '#53b0b8', '#93cfc8', '#d3e9dc'], bar: '#0e3646',
    go: (g) => { const k = 0.75, W = g.w, f = (x) => W * (Math.log(1 + k * 2 * clamp(x / W, -0.2, 1.3)) / Math.log(1 + k * 2)); const out = []; let x = -g.s, j = 0; while (x < W + g.s) { const p = g.s * (1.35 - 0.8 * clamp(x / W)), m = Math.ceil(g.h / p) + 3; for (let i = -1; i < m; i++) { const y = g.h / 2 + (i - Math.floor(m / 2) + (j % 2 ? 0.5 : 0)) * p; if (g.near(x, y, p * 0.5)) out.push({ x, y, c: clamp(Math.floor(y / g.h * 4.2 + g.rnd() * 0.9), 0, 4) }); } x += p * 0.84; j++; } return out; } },
  { id: 'dragonfly', group: 0, t: 'Dragonfly wing', how: 'Long cells above, a fine net below. Thin dark veins.', n: 170, gap: 0.05, rim: 0.05, round: 26, col: ['#9fd8da', '#b9e4e0', '#84c8d2', '#d4efe6'], bar: '#17363c',
    go: (g, n) => list(free(g, n, { size: (x, y) => 1.7 - 1.25 * clamp(y / g.h) ** 0.7, sx: 1.35, steps: 2 }), () => pick(g, 4)) },
  { id: 'zebra', group: 0, t: 'Zebra', how: 'Many small even cells. The colour follows waving stripes, so the stripes have broken edges.', n: 330, gap: 0.02, rim: 0, round: 0, col: ['#17171a', '#f5f3ec'], bar: '#8b8a86',
    go: (g, n) => { const T = g.s * 6.5; return list(free(g, n, { tries: 6, steps: 2 }), ([x, y]) => Math.sin((x + Math.sin(y / g.h * 5 + x / g.w * 2) * T * 0.55) / T * TAU) > 0 ? 0 : 1); } },
  { id: 'mud', group: 1, t: 'Dry earth', how: 'Uneven plates of all sizes with thin cracks and sharp corners.', n: 75, gap: 0.06, rim: 0.03, round: 5, col: ['#c79a6b', '#b98a5b', '#d3a97b', '#a87a4e'], bar: '#3a2517',
    go: (g, n) => { const m = hills(g, 8); return list(free(g, n, { size: (x, y) => 1.5 - 1.1 * m(x, y), tries: 2, steps: 0 }), () => pick(g, 4)); } },
  { id: 'honey', group: 1, t: 'Honeycomb', how: 'Exact six-sided cells, some filled with darker honey.', n: 120, gap: 0.13, rim: 0.06, round: 8, col: ['#f2b632', '#f7ca57', '#d98a17', '#fbe09a'], bar: '#7a4a0c',
    go: (g) => { const dx = g.s * 1.075; return list(rows(g, dx, dx * Math.sqrt(3) / 2), () => [0, 0, 1, 1, 2, 3][pick(g, 6)]); } },
  { id: 'pebbles', group: 1, t: 'Pebbles', how: 'Round stones, large and small mixed.', n: 95, gap: 0.09, rim: 0.05, round: 92, col: ['#8b9296', '#a9aca8', '#6e777d', '#c9c4b8', '#b39f8b'], bar: '#3a4145',
    go: (g, n) => { const m = hills(g, 10); return list(free(g, n, { size: (x, y) => 0.6 + 1.1 * m(x, y), tries: 5, steps: 1 }), () => pick(g, 5)); } },
  { id: 'basalt', group: 1, t: 'Basalt columns', how: 'Even cells, tightly packed, no gap to speak of.', n: 90, gap: 0.045, rim: 0.02, round: 4, col: ['#4b5258', '#5a6268', '#3f464c', '#6b7378'], bar: '#16191c',
    go: (g, n) => list(free(g, n, { tries: 14, steps: 6 }), () => pick(g, 4)) },
  { id: 'foam', group: 1, t: 'Sea foam', how: 'A few huge bubbles with crowds of tiny ones between them.', n: 170, gap: 0.08, rim: 0.03, round: 100, col: ['#e9f7f8', '#c6e8ee', '#9ad3e0', '#ffffff'], bar: '#2a7f9e',
    go: (g, n) => { const m = hills(g, 6); return list(free(g, n, { size: (x, y) => 0.28 + 1.9 * m(x, y) ** 3, tries: 8, steps: 1 }), () => pick(g, 4)); } },
  { id: 'glass', group: 2, t: 'Stained glass', how: 'Free cells in strong colours with dark lead between them.', n: 70, gap: 0.08, rim: 0.08, round: 0, col: ['#c8202f', '#f2a81d', '#1f6fb2', '#2f9e5b', '#6b3fa0', '#f3e3b0'], bar: '#17171c',
    go: (g, n) => list(free(g, n, { tries: 5, steps: 1 }), () => pick(g, 6)) },
  { id: 'shatter', group: 2, t: 'Broken glass', how: 'Splinters around one point: tiny there, large at the edge.', n: 120, gap: 0.035, rim: 0, round: 0, col: ['#cfe3ea', '#b5d2dd', '#e6f1f4', '#9cc0ce'], bar: '#1f3540',
    go: (g) => { let c = [g.w * 0.42, g.h * 0.45], k = 0; while (g.dist(...c) < g.deep * 0.4 && k++ < 300) c = [g.w * g.rnd(), g.h * g.rnd()]; const out = [{ x: c[0], y: c[1], c: 2 }]; let r = g.s * 0.28; const far = Math.hypot(g.w, g.h), m = 13; let j = 0; while (r < far) { for (let i = 0; i < m; i++) { const t = (i + (j % 2 ? 0.5 : 0) + (g.rnd() - 0.5) * 0.55) / m * TAU, q = r * (1 + (g.rnd() - 0.5) * 0.22), p = [c[0] + Math.cos(t) * q, c[1] + Math.sin(t) * q]; if (g.near(p[0], p[1], r * 0.2)) out.push({ x: p[0], y: p[1], c: pick(g, 4) }); } r *= 1.42; j++; } return out; } },
  { id: 'terrazzo', group: 2, t: 'Terrazzo', how: 'Loose chips in many colours. Half of the cells stay empty.', n: 170, gap: 0.2, rim: 0, round: 6, col: ['#d9776a', '#e8b04b', '#3f6f6a', '#8fa9b8', '#4a4744', '#f1ede6'], bar: '#f1ede6',
    go: (g, n) => { const m = hills(g, 9); return list(free(g, n, { size: (x, y) => 0.7 + 0.8 * m(x, y), tries: 2, steps: 0 }), () => g.rnd() < 0.45 ? 5 : pick(g, 5)); } },
];
export const GROUPS = ['Animals', 'Nature', 'Made by people'];

/** A design on an outline. take: 'both', 'cells' (keep the colours) or 'colours' (keep the cells). */
export const make = (p, { region, w, h }, { take = 'both', dense = 1, seed = 3, base = { tint: '#d3cfdd', bar: '#ffffff' } } = {}) => {
  const count = Math.max(8, Math.round((take === 'colours' ? 60 : p.n) * dense)), g = ground(region, w, h, count, seed);
  const cells = take === 'colours' ? list(free(g, count, { tries: 4, steps: 0 }), () => pick(g, p.col.length)) : p.go(g, count), s = g.s;
  const own = take !== 'colours';
  return { w, h, region, pts: cells.map((c) => [c.x / w, c.y / h]), gap: +(s * (own ? p.gap : 0.13)).toFixed(2), rim: +(s * (own ? p.rim : 0.17)).toFixed(2), round: own ? p.round : 60, tool: 0, look: 'pieces', fill: cells.map((c) => take === 'cells' ? base.tint : p.col[c.c]), bar: take === 'cells' ? base.bar : p.bar };
};
