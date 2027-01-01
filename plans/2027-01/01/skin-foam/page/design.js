// The designs of the mock: what somebody chose, as a job for the trial core. Not editor code.
import { placeSkin } from './engine/skins.js';
const heart = Array.from({ length: 72 }, (_, i) => { const t = i / 72 * Math.PI * 2; return [0.5 + 16 * Math.sin(t) ** 3 / 33, 0.53 + (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 31]; }).flat();
// roll: the flat cells rolled around it, exact. grid: only with the grid. dims: [id, name, from, to, first value], in mm
const H = (a, b, v) => ['h', 'Height', a, b, v];
export const OBJECTS = {
  vase: { t: 'Vase', roll: 1, n: 130, dims: [H(60, 240, 124), ['w', 'Widest', 40, 180, 84], ['at', 'Widest at', 20, 75, 34, '%'], ['neck', 'Neck', 16, 120, 30]] }, pot: { t: 'Pen pot', roll: 0, n: 90, dims: [H(40, 200, 95), ['top', 'Top', 40, 160, 80], ['low', 'Bottom', 40, 160, 74]] },
  lamp: { t: 'Lamp shade', roll: 2, n: 90, dims: [H(50, 240, 100), ['top', 'Top', 30, 200, 60], ['low', 'Bottom', 40, 240, 120], ['belly', 'Belly', -20, 60, 0]] }, globe: { t: 'Round lamp', roll: 2, n: 90, dims: [H(50, 240, 96), ['top', 'Top', 30, 200, 46], ['low', 'Bottom', 30, 200, 46], ['belly', 'Belly', 0, 60, 27]] },
  bowl: { t: 'Bowl', roll: 3, n: 90, dims: [H(25, 140, 52), ['w', 'Width', 60, 240, 130], ['foot', 'Foot', 25, 130, 58]] }, ring: { t: 'Bracelet', roll: 0, open: 1, n: 60, dims: [H(8, 60, 24), ['w', 'Inside', 45, 85, 64]] },
  ball: { t: 'Ball', grid: 1, n: 70, dims: [['w', 'Width', 40, 160, 90]] }, duck: { t: 'Your model', grid: 2, n: 130, dims: [['w', 'Length', 50, 200, 108]] }
};
export const PATTERNS = { random: 'Free cells', giraffe: 'Giraffe', honey: 'Honeycomb', dragonfly: 'Dragonfly wing', fish: 'Fish scales', foam: 'Sea foam', mud: 'Dry earth', shatter: 'Broken glass' };
export const PAL = { sand: ['#e9d9b8', '#d9b98a', '#c89f6d', '#b98958'], sea: ['#2a7f8e', '#4fa9b0', '#8fd0c8', '#1f5f78'], coral: ['#f28482', '#f6a58f', '#e5606d', '#f7c8a8'], night: ['#34436b', '#7d5ba6', '#d9728a', '#f0a868'], leaf: ['#3f7d5c', '#64a87f', '#a08f3e', '#8fb96a'], white: ['#f2efe8', '#e4dfd4', '#d6d0c3', '#efe9dc'] };
export const SPLIT = 35; // depth is a place on the way from Skin (0) to Foam (100). Up to SPLIT the net gets a twin, then bubbles are added below
export const dimsOf = (k) => Object.fromEntries(OBJECTS[k].dims.map(([id, , , , v]) => [id, v]));
export const FIRST = { object: 'vase', dim: dimsOf('vase'), pattern: 'random', surface: 'open', depth: 0, inside: 'rods', count: 130, bar: 2.8, wall: 2.4, even: 4, round: 60, small: 'even', seed: 1, pal: 'sea', tone: 'one' };
const ready = (id, t, object, d, dim = {}) => [id, t, { object, dim: { ...dimsOf(object), ...dim }, ...d }];
export const READY = [
  ready('lampshade', 'Lamp shade', 'lamp', { count: 90, bar: 3.2, pal: 'white' }), ready('netvase', 'Net vase', 'vase', { count: 150, small: 'low', tone: 'high' }), ready('stonevase', 'Stone vase', 'vase', { surface: 'pebbles', count: 140, bar: 1.4, pal: 'sand', tone: 'mix' }, { neck: 40, at: 45 }), ready('bracelet', 'Bracelet', 'ring', { count: 60, bar: 2.2, pal: 'night', tone: 'high' }), ready('penpot', 'Giraffe pot', 'pot', { surface: 'raised', pattern: 'giraffe', count: 60, bar: 3, pal: 'sand', tone: 'mix' }),
  ready('honeylamp', 'Honey lamp', 'globe', { pattern: 'honey', count: 110, bar: 2.6, pal: 'sand', tone: 'high' }), ready('wingbowl', 'Wing bowl', 'bowl', { pattern: 'dragonfly', count: 120, bar: 2.4, pal: 'leaf', tone: 'high' }), ready('tallvase', 'Tall vase', 'vase', { pattern: 'foam', count: 110, bar: 2.6, pal: 'coral', tone: 'high' }, { h: 200, w: 76, at: 60, neck: 44 })
];
/** width, height, and the three numbers of the form, as the core wants them */
const body = (d) => {
  const m = d.dim, k = d.object, clamp = (v) => Math.max(0.12, v);
  if (k === 'vase') { const w = Math.max(m.w, m.neck); return [w, m.h, [0.72, clamp(m.neck / w), m.at / 100]]; }
  if (k === 'bowl') return [m.w, m.h, [clamp(Math.min(1, m.foot / m.w)), 0, 0]]; if (k === 'ring') return [m.w + 2 * d.wall, m.h, [1, 1, 0]];
  if (OBJECTS[k].roll !== undefined) { const c = m.belly || 0, f = (t) => m.low + (m.top - m.low) * t + c * 8 * t * (1 - t), w = Math.max(...Array.from({ length: 41 }, (_, i) => f(i / 40))); return [w, m.h, [m.low / w, m.top / w, 2 * c / w]]; }
  return [m.w, m.h || m.w, []];
};
const radius = (kind, t, [a, b, c]) => { const s = (x) => x * x * (3 - 2 * x); return kind === 1 ? (t < c ? a + (1 - a) * s(t / c) : 1 + (b - 1) * s((t - c) / (1 - c))) : kind === 3 ? a + (1 - a) * Math.sqrt(Math.max(0, 1 - (1 - t) ** 2)) : a + (b - a) * t + c * 4 * t * (1 - t); };
// the cells of a 2D pattern on the strip that goes around the object. Its width is a full turn, its height follows from equal angles
const memo = new Map(), cellsOf = (d, o, w, h, form) => {
  const key = JSON.stringify([d.pattern, d.count, d.seed, o.roll, w, h, form, d.wall]); if (memo.has(key)) return memo.get(key);
  const base = o.open || o.roll === 2 ? 0 : Math.max(d.wall, 1.2), n = 400, r = (z) => w / 2 * radius(o.roll, Math.min(1, Math.max(0, z / h)), form); let long = 0; for (let i = 0; i < n; i++) { const dz = (h - base) / n, z = base + i * dz; long += Math.hypot(dz, r(z + dz) - r(z)) / r(z + dz / 2); }
  const W = 240, L = W * long / (2 * Math.PI), pts = placeSkin({ skin: d.pattern, region: [[[0, 0], [W, 0], [W, L], [0, L]]], w: W, h: L, count: d.count, seed: d.seed }).filter(([x, y]) => x >= 0 && x < W && y >= 0 && y < L), out = pts.flatMap(([x, y]) => [x / W, 1 - y / L]);
  if (memo.size > 20) memo.clear(); memo.set(key, out); return out;
};
/** rough: bigger steps, while a slider moves. d.err: the largest error in mm, for an export */
export const job = (d, rough) => {
  const o = OBJECTS[d.object], [w, h, form] = body(d), rolled = 'roll' in o, open = d.surface === 'open', small = { even: 0, low: 0.7, high: -0.7 }[d.small], k = Math.max(1, Math.max(w, h) / 125), step = d.step || (rough ? 1.7 : 0.85) * k, depth = !open ? 0 : d.depth, amount = d.surface === 'pebbles' ? 3.4 : Math.min(2, d.wall * 0.8);
  const more = rolled ? [o.open || 0, ...form, ...(d.own || (d.pattern === 'random' ? [] : cellsOf(d, o, w, h, form)))] : o.grid === 5 ? [w * 0.92, ...heart] : [];
  if (rolled && !depth) return [0, o.roll, d.count, d.bar, d.wall, ['open', 'pebbles', 'raised', 'hollows'].indexOf(d.surface), d.seed, d.even, d.err ? -d.err : 1.5 * k, w, h, small, d.round / 100, amount, ...more];
  if (!rolled && !open) return [1, o.grid, d.count, d.bar, d.wall, { pebbles: 1, raised: 3, hollows: 4 }[d.surface], d.seed, d.even, step, w, h, -small, d.round / 150, amount, ...more];
  return [5, rolled ? 10 + o.roll : o.grid, d.count, d.bar, 1000 + depth / 100, d.inside === 'rods' ? 0 : 1, d.seed, d.even, step, w, h, rolled ? small : -small, d.round / 150, d.wall, ...more];
};
const lin = (c) => [1, 3, 5].map((k) => ((parseInt(c.slice(k, k + 2), 16) / 255 + 0.055) / 1.055) ** 2.4), mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
export const paint = (m, d) => {
  const p = PAL[d.pal].map(lin), n = m.pos.length / 3, col = new Float32Array(n * 3); let lo = Infinity, hi = -Infinity; for (let i = 2; i < m.pos.length; i += 3) { lo = Math.min(lo, m.pos[i]); hi = Math.max(hi, m.pos[i]); }
  const bars = d.surface === 'open' ? p[0] : mix(p[3], [0, 0, 0], 0.45);
  for (let i = 0; i < n; i++) { const c = m.cell[i], t = (m.pos[i * 3 + 2] - lo) / (hi - lo || 1) * 2.999, free = c === 0xffffffff; const q = d.tone === 'high' ? mix(p[t | 0], p[(t | 0) + 1], t % 1) : free ? bars : d.tone === 'mix' ? p[(c * 2654435761 >>> 0) % 4] : p[0]; col.set(q, i * 3); }
  return col;
};
/** the name of the place on the way */
export const STAGES = ['Skin', 'Double net', 'Sponge', 'Foam'], stage = (t) => t < 6 ? 0 : t <= SPLIT + 1 ? 1 : t < 95 ? 2 : 3;
