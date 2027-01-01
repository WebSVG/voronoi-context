// The designs of the mock: what somebody chose, as a job for the trial core. Not editor code.
// roll: the flat cells rolled around it, exact. Other objects, and everything deeper than a wall, use the grid.
const heart = Array.from({ length: 72 }, (_, i) => { const t = i / 72 * Math.PI * 2; return [0.5 + 16 * Math.sin(t) ** 3 / 33, 0.53 + (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 31]; }).flat();
export const OBJECTS = {
  vase: { t: 'Vase', roll: 1, w: 80, h: 124, n: 130, i: 'M11 3H21Q19 8 23 13Q27 20 20 27H12Q5 20 9 13Q13 8 11 3Z' }, pot: { t: 'Pen pot', roll: 0, w: 80, h: 95, n: 90, i: 'M7 4H25V27H7Z' }, lamp: { t: 'Lamp', roll: 2, w: 100, h: 96, n: 90, i: 'M12 4H20Q27 12 27 16T20 27H12Q5 20 5 16T12 4Z' }, bowl: { t: 'Bowl', roll: 3, w: 130, h: 52, n: 90, i: 'M3 9H29Q28 24 20 25H12Q4 24 3 9Z' },
  plate: { t: 'Flat plate', grid: 5, thin: 1, w: 100, h: 6, n: 60, i: 'M16 24L5 15A6.500 6.500 0 0 1 16 9A6.500 6.500 0 0 1 27 15ZM5 18L16 28L27 18' },
  ring: { t: 'Bracelet', roll: 0, open: 1, w: 68, h: 24, n: 60, i: 'M16 7A13 8 0 1 0 16.1 7ZM16 11A8 4.500 1 1 15.9 11Z' }, ball: { t: 'Ball', grid: 1, w: 90, h: 90, n: 70, i: 'M16 4A12 12 0 1 0 16.1 4Z' }, duck: { t: 'Your model', grid: 2, w: 108, h: 90, n: 130, i: 'M20 5A6 6 0 0 1 26 11L30 13L25 15Q29 26 16 27Q4 27 3 15L9 18Q15 17 15 11A6 6 0 0 1 20 5Z' }, flat: { t: 'Thick piece', grid: 5, w: 100, h: 24, n: 110, i: 'M16 27L4 15A7 7 0 0 1 16 8A7 7 0 0 1 28 15Z' }
};
OBJECTS.ring.i = 'M16 6A13 9 0 1 0 16.1 6ZM16 11A8 4.5 0 1 1 15.9 11Z';
export const PAL = { sand: ['#e9d9b8', '#d9b98a', '#c89f6d', '#b98958'], sea: ['#2a7f8e', '#4fa9b0', '#8fd0c8', '#1f5f78'], coral: ['#f28482', '#f6a58f', '#e5606d', '#f7c8a8'], night: ['#34436b', '#7d5ba6', '#d9728a', '#f0a868'], leaf: ['#3f7d5c', '#64a87f', '#a08f3e', '#8fb96a'], white: ['#f2efe8', '#e4dfd4', '#d6d0c3', '#efe9dc'] };
export const THIN = 2.4, SPLIT = 35; // depth is a place on the way from Skin (0) to Foam (100). Up to SPLIT the net gets a twin, then bubbles are added below
export const FIRST = { object: 'vase', surface: 'open', depth: 0, inside: 'rods', count: 130, bar: 2.8, even: 4, round: 60, small: 'even', seed: 1, size: 100, pal: 'sea', tone: 'one', cut: false };
export const READY = [
  ['lampshade', 'Lamp shade', 'skin', { object: 'lamp', count: 90, bar: 3.2, pal: 'white', small: 'even' }], ['netvase', 'Net vase', 'skin', { object: 'vase', count: 150, small: 'low', pal: 'sea', tone: 'high' }], ['stonevase', 'Stone vase', 'skin', { object: 'vase', surface: 'pebbles', count: 140, bar: 1.4, pal: 'sand', tone: 'mix' }], ['bracelet', 'Bracelet', 'skin', { object: 'ring', count: 60, bar: 2.2, pal: 'night', tone: 'high' }], ['penpot', 'Pen pot', 'skin', { object: 'pot', surface: 'raised', count: 70, bar: 3, pal: 'leaf', tone: 'mix' }],
  ['coral', 'Coral lamp', 'foam', { object: 'lamp', count: 110, depth: 50, bar: 3, pal: 'coral', tone: 'high' }], ['foamball', 'Foam ball', 'foam', { object: 'ball', count: 90, depth: 100, bar: 3, pal: 'night', tone: 'high' }], ['stones', 'Stone heart', 'foam', { object: 'flat', count: 60, depth: 100, inside: 'stones', bar: 2, pal: 'coral', tone: 'mix' }], ['sponge', 'Sponge duck', 'foam', { object: 'duck', count: 120, depth: 100, inside: 'bubbles', bar: 2, pal: 'sand', tone: 'one' }]
];
/** rough: bigger steps, while a slider moves */
export const job = (d, rough) => {
  if (OBJECTS[d.object].thin && d.depth) d = { ...d, depth: 0 }; // too thin to go deeper: the depth rests
  const o = OBJECTS[d.object], k = d.size / 100, w = o.w * k, h = o.h * k, rolled = 'roll' in o, open = d.surface === 'open', small = { even: 0, low: 0.7, high: -0.7 }[d.small], step = (rough ? 1.7 : 0.85) * Math.max(1, k), flat = o.grid === 5, more = d.own ? [o.open || 0, ...d.own] : o.open ? [1] : flat ? [w * 0.92, ...heart] : [], amount = d.surface === 'pebbles' ? 3.4 : 2;
  if (d.inside === 'stones' && open && !rolled && d.depth === 100) return [2, o.grid, flat ? d.count : Math.round(d.count / 2), d.bar, 0, 2, d.seed, d.even, step, w, h, 0, d.round / 150, 0, ...more];
  if (rolled && !d.cut && (!d.depth || !open)) return [0, o.roll, d.count, d.bar, THIN, ['open', 'pebbles', 'raised', 'hollows'].indexOf(d.surface), d.seed, d.even, 1.5, w, h, small, d.round / 100, amount, ...more];
  if (!rolled && !open) return [1, o.grid, d.count, d.bar, THIN, { pebbles: 1, raised: 3, hollows: 4 }[d.surface], d.seed, d.even, step, w, h, -small, d.round / 150, amount, ...more];
  return [d.cut ? 6 : 5, rolled ? 10 + o.roll : o.grid, d.count, d.bar, 1000 + (open ? d.depth / 100 : 0), d.inside === 'rods' ? 0 : 1, d.seed, d.even, step, w, h, rolled ? small : -small, d.round / 150, THIN, ...more];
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
