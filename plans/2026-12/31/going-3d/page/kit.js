// Mock-up only, not editor code. Shapes and cells as distance fields, turned into one closed mesh.
// Every idea is: a shape (distance d, negative inside) x cells (distance b to the next cell border) x a rule.
// Lengths in mm, z is up.
export const random = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const { min, max, abs, sqrt, hypot, exp, log, sin, cos, PI } = Math;
const mix = (a, b, t) => a + (b - a) * t, step = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k / 4; };

// shapes: d(x, y, z), box half sizes, and for open ones the heights of the two rims
const ellipsoid = (cx, cy, cz, a, b, c) => (x, y, z) => { x -= cx; y -= cy; z -= cz; const k = hypot(x / a, y / b, z / c), g = hypot(x / a / a, y / b / b, z / c / c); return g < 1e-9 ? -min(a, b, c) : k * (k - 1) / g; };
const turned = (r, H) => { const e = 0.5; return (x, y, z) => { const q = max(-H, min(H, z)), s = (r(q + e) - r(q - e)) / (2 * e); return (hypot(x, y) - r(z)) / sqrt(1 + s * s); }; };
const vaseR = (z) => 27 + 13 * sin((z + 62) / 124 * PI * 1.55 + 0.35) , lampR = (z) => 33 + 17 * cos((z + 48) / 96 * PI * 0.62);
const duck = (() => { const body = ellipsoid(0, 0, -16, 40, 27, 23), head = ellipsoid(22, 0, 23, 17, 16, 17), tail = ellipsoid(-37, 0, -3, 13, 13, 12), beak = ellipsoid(41, 0, 20, 10, 9, 4.5), neck = ellipsoid(18, 0, 4, 15, 15, 16); return (x, y, z) => max(smin(smin(smin(smin(body(x, y, z), neck(x, y, z), 10), head(x, y, z), 8), tail(x, y, z), 18), beak(x, y, z), 4), -35 - z); })();
const heart = (x, y, z) => { const f = (x, y, z) => { x /= 33; y /= 33; z /= 33; const a = x * x + 9 / 4 * y * y + z * z - 1; return a * a * a - x * x * z * z * z - 9 / 80 * y * y * z * z * z; }, v = f(x, y, z), e = 0.3, g = hypot(f(x + e, y, z) - v, f(x, y + e, z) - v, f(x, y, z + e) - v) / e; return v / max(g, 0.004); };
const block = (a, b, c, r = 2) => (x, y, z) => { const p = abs(x) - a + r, q = abs(y) - b + r, s = abs(z) - c + r; return hypot(max(p, 0), max(q, 0), max(s, 0)) + min(max(p, q, s), 0) - r; };
export const SHAPES = {
  vase: { d: turned(vaseR, 62), box: [44, 44, 64], open: [null, 62], floor: -62 },
  lamp: { d: turned(lampR, 48), box: [54, 54, 50], open: [-48, 48] },
  ball: { d: (x, y, z) => hypot(x, y, z) - 45, box: [47, 47, 47] },
  bracelet: { d: (x, y, z) => hypot(max(abs(hypot(x, y) - 34) - 1.2, 0), max(abs(z) - 12, 0)) + min(max(abs(hypot(x, y) - 34) - 1.2, abs(z) - 12), 0) - 1.2, box: [39, 39, 16], solid: true, rimZ: 12.5 },
  duck: { d: duck, box: [53, 32, 42] }, heart: { d: heart, box: [44, 26, 44] },
  cube: { d: block(38, 38, 38), box: [40, 40, 40] },
  // plates lie flat; h is the greatest height
  tile: { d: (x, y, z) => { const p = abs(x) - 52, q = abs(y) - 36; return hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - 6; }, box: [60, 44, 0], flat: true },
  round: { d: (x, y) => hypot(x, y) - 50, box: [52, 52, 0], flat: true }
};

// seeds: many samples on the surface or in the volume, a spread choice, then a few steps towards equal cells
const push = (d, p, n = 3) => { for (let i = 0; i < n; i++) { const e = 0.2, v = d(...p), g = [d(p[0] + e, p[1], p[2]) - v, d(p[0], p[1] + e, p[2]) - v, d(p[0], p[1], p[2] + e) - v].map((q) => q / e), l = g[0] ** 2 + g[1] ** 2 + g[2] ** 2 || 1; p = p.map((q, k) => q - v * g[k] / l); } return p; };
export const seedsOf = (S, where, count, { even = 3, seed = 1, small = null } = {}) => {
  const rnd = random(seed * 7919 + 5), [X, Y, Z] = S.box, pool = [], want = max(1500, min(9000, count * 24)), lo = S.open?.[0] ?? -Z, hi = S.open?.[1] ?? Z;
  for (let g = 0; pool.length < want && g < want * 200; g++) {
    let p = [(rnd() * 2 - 1) * X, (rnd() * 2 - 1) * Y, S.flat ? 0 : (rnd() * 2 - 1) * Z]; const v = S.d(...p);
    if (where === 'skin') { if (abs(v) > 1.5) continue; p = push(S.d, p); if (p[2] < lo || p[2] > hi) continue; } else if (v > 0) continue;
    if (small && rnd() > small(p, S)) continue;
    pool.push(p);
  }
  const far = new Float64Array(pool.length).fill(Infinity), pts = []; // spread: take the best of a few tries
  for (let i = 0; i < count; i++) {
    let best = 0, bd = -1; for (let t = 0; t < 14; t++) { const j = floor(rnd() * pool.length); if (far[j] > bd) { bd = far[j]; best = j; } }
    const s = pool[best]; pts.push([...s]); pool.forEach((q, j) => { const e = (q[0] - s[0]) ** 2 + (q[1] - s[1]) ** 2 + (q[2] - s[2]) ** 2; if (e < far[j]) far[j] = e; });
  }
  for (let k = 0; k < even; k++) {
    const sum = pts.map(() => [0, 0, 0, 0]);
    for (const q of pool) { let b = 0, bd = Infinity; for (let i = 0; i < pts.length; i++) { const s = pts[i], e = (q[0] - s[0]) ** 2 + (q[1] - s[1]) ** 2 + (q[2] - s[2]) ** 2; if (e < bd) { bd = e; b = i; } } const m = sum[b]; m[0] += q[0]; m[1] += q[1]; m[2] += q[2]; m[3]++; }
    sum.forEach((m, i) => { if (m[3]) { const p = [m[0] / m[3], m[1] / m[3], m[2] / m[3]]; pts[i] = where === 'skin' ? push(S.d, p) : p; } });
  }
  return pts;
};
const floor = Math.floor;

// cells: distance to the nearest border (b), to the second nearest (c), and which cell (i)
const cellsOf = (pts, box, reach, soft) => {
  const n = pts.length, w = max(4, (8 * box[0] * box[1] * max(box[2], 4) / n) ** (1 / 3) / 2), N = box.map((q) => Math.ceil(2 * (q + 6) / w) + 1), lists = new Map(), diag = w * sqrt(3) / 2;
  const R = { b: 0, c: 0, i: 0 };
  return (x, y, z) => {
    const kx = floor((x + box[0] + 6) / w), ky = floor((y + box[1] + 6) / w), kz = floor((z + box[2] + 6) / w), key = (kz * N[1] + ky) * N[0] + kx;
    let L = lists.get(key);
    if (!L) { const c = [(kx + 0.5) * w - box[0] - 6, (ky + 0.5) * w - box[1] - 6, (kz + 0.5) * w - box[2] - 6], d = pts.map((p) => hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])), m = min(...d) + 2 * diag + 2 * reach; L = pts.map((_, i) => i).filter((i) => d[i] <= m); lists.set(key, L); }
    let i = 0, e = Infinity; for (const j of L) { const p = pts[j], q = (p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2; if (q < e) { e = q; i = j; } }
    const s = pts[i]; let b = reach, c = reach, sum = 0;
    for (const j of L) { if (j === i) continue; const p = pts[j], v = ((p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2 - e) / (2 * hypot(p[0] - s[0], p[1] - s[1], p[2] - s[2])); if (v < b) { c = b; b = v; } else if (v < c) c = v; if (soft && v < reach) sum += exp(-v / soft); }
    R.b = soft && sum ? min(b, -soft * log(sum)) : b; R.c = c; R.i = i; R.raw = b; return R;
  };
};

// Ideas. p: count, bar (mm), third (its meaning depends on the idea)
// open foam: rods where three cells meet, and rods where two cells meet the cut
const strut = (d, c, r) => max(d, min(sqrt(c.b * c.b + c.c * c.c), hypot(c.b, d + r)) * 0.9 - r * 0.9);
const hash = (i) => { const t = sin(i * 127.1 + 3.7) * 43758.5453; return t - floor(t); };
const shell = (d, t) => abs(d + t / 2) - t / 2;
export const IDEAS = [
  { id: 'skyline', way: 1, t: 'Skyline', say: 'Every cell is a block with its own height. The highest are in the middle.', shape: 'tile', on: 'in', n: 60, bar: 1.2, third: ['Height difference', 4, 34, 24], pal: ['#e9b44c', '#d9793d', '#b4483a', '#6e3044'], use: 'Wall art, desk landscape', top: 38,
    f: ({ S, C, P, pts }) => (x, y, z) => { const c = C(x, y, 0), s = pts[c.i], h = 4 + P.third * (exp(-(s[0] ** 2 + s[1] ** 2 * 1.6) / 900) * 0.8 + hash(c.i) * 0.2); return max(S.d(x, y, 0), min(max(z - h, P.bar / 2 - c.b), z - 2.4), -z); }, tint: ({ pts }) => (i) => 1 - (exp(-(pts[i][0] ** 2 + pts[i][1] ** 2 * 1.6) / 900) * 0.8 + hash(i) * 0.2) },
  { id: 'pebbles', way: 1, t: 'Pebbles', say: 'Every cell swells into a smooth stone on a thin plate.', shape: 'round', on: 'in', n: 45, bar: 2.4, soft: 1.6, third: ['Swell', 2, 16, 10], pal: ['#d8d2c4', '#a9a294', '#7d7a74', '#c4a98a'], use: 'Coaster, massage mat, tile', top: 20,
    f: ({ S, C, P }) => (x, y, z) => { const c = C(x, y, 0), e = min(c.b, -S.d(x, y, 0)) - P.bar / 2, h = 3 + P.third * sqrt(1 - (1 - min(1, max(0, e) / 8)) ** 2); return max(S.d(x, y, 0), (e > 0 ? (z - h) * 0.6 : z - 3), -z); } },
  { id: 'facets', way: 1, t: 'Facets', say: 'Every cell is a flat roof with its own tilt, like cut stone.', shape: 'tile', on: 'in', n: 48, bar: 0, third: ['Tilt', 0.1, 0.9, 0.5], pal: ['#b9d7d9', '#6fa3ad', '#3d6d7c', '#e2ece9'], use: 'Tile, box lid, stamp', top: 26,
    f: ({ S, C, P, pts }) => (x, y, z) => { const c = C(x, y, 0), s = pts[c.i], a = hash(c.i) * 2 * PI; return max(S.d(x, y, 0), (z - 11 - P.third * ((x - s[0]) * cos(a) + (y - s[1]) * sin(a))) / sqrt(1 + P.third ** 2), -z); } },
  { id: 'relief', way: 1, t: 'Raised frame', say: 'The bars stand on a closed plate. Today’s frame, with a floor.', shape: 'tile', on: 'in', n: 55, bar: 3, soft: 1, third: ['Bar height', 2, 16, 8], pal: ['#2f5d50'], use: 'Mould, tray, stamp for clay', top: 20,
    f: ({ S, C, P }) => (x, y, z) => { const d = S.d(x, y, 0), c = C(x, y, 0); return max(d, min(z - 2.4, max(z - 2.4 - P.third, min(c.b - P.bar / 2, -d - 3.5))), -z); } },
  { id: 'bowl', way: 1, t: 'Bowl', say: 'The flat frame is pressed into a bowl. The openings stay open.', shape: 'round', on: 'in', n: 70, bar: 3, soft: 1.2, third: ['Depth', 4, 34, 24], pal: ['#c65f3b'], use: 'Fruit bowl, lamp cover', top: 38,
    f: ({ S, C, P }) => (x, y, z) => { const d = S.d(x, y, 0), c = C(x, y, 0), r = hypot(x, y), h = P.third * (r / 50) ** 2, k = 1 / sqrt(1 + (P.third * 2 * r / 2500) ** 2); return max(d, abs(z - h - 2) * k - 1.7, min(c.b - P.bar / 2, -d - 3.5, r - 13)); } },
  { id: 'picture', way: 1, t: 'Height from a picture', say: 'A picture sets the heights, as it sets the cell sizes today. Here: a wave.', shape: 'tile', on: 'in', n: 260, bar: 0.5, third: ['Height difference', 4, 34, 20], pal: ['#f4f1e8', '#9cc7d8', '#3f86ab', '#173f63'], use: 'Portrait or map in cells', top: 38,
    f: ({ S, C, P, pts }) => (x, y, z) => { const c = C(x, y, 0), s = pts[c.i], h = 3 + P.third * wave(s); return max(S.d(x, y, 0), min(max(z - h, P.bar / 2 - c.b), z - 2.4), -z); }, tint: ({ pts }) => (i) => 1 - wave(pts[i]) },
  { id: 'lamp', way: 2, t: 'Lamp shade', say: 'A ready shape with open cells and a closed rim at both ends.', shape: 'lamp', on: 'skin', n: 90, bar: 3.2, soft: 1.2, third: ['Wall', 1.2, 5, 2.4], pal: ['#fff3dd'], glow: 1, use: 'Lamp, lantern, candle cover', f: null },
  { id: 'vase', way: 2, t: 'Net vase', say: 'Small cells at the bottom, large ones at the top. The floor is closed.', shape: 'vase', on: 'skin', n: 130, bar: 2.8, soft: 1.2, third: ['Wall', 1.2, 5, 2.6], small: (p) => mix(1, 0.12, (p[2] + 62) / 124), pal: ['#3b7a78'], use: 'Vase with a glass inside, pen holder', f: null },
  { id: 'scales', way: 2, t: 'Bumpy vase', say: 'The cells swell instead of opening, so it holds and prints without supports.', shape: 'vase', on: 'skin', n: 140, bar: 0, third: ['Swell', 0.5, 6, 3.6], pal: ['#7b4b94', '#9a6bb0', '#5a3674', '#b48cc4'], use: 'Vase, planter, grip',
    f: ({ S, C, P }) => (x, y, z) => { const c = C(x, y, z), e = min(1, c.b / 6), d = S.d(x, y, z) - P.third * sqrt(1 - (1 - e) ** 2) + 1; return max(d * 0.75, z - 62, -62 - z, min(-(S.d(x, y, z) + 3), z - 60 + 1e3 * (z < -58))); } },
  { id: 'ball', way: 2, t: 'Ball', say: 'The simplest closed shape, hollow with open cells.', shape: 'ball', on: 'skin', n: 70, bar: 3.4, soft: 1.4, third: ['Wall', 1.2, 6, 3], pal: ['#d1495b'], use: 'Bauble, dice, dog toy', f: null },
  { id: 'bracelet', way: 2, t: 'Bracelet', say: 'A ring as wide as your wrist. The size is the inner diameter.', shape: 'bracelet', on: 'skin', n: 85, bar: 2, soft: 0.8, third: ['Edge', 1, 4, 1.8], pal: ['#d8b25c'], use: 'Bracelet, ring, napkin ring',
    f: ({ S, C, P }) => (x, y, z) => { const r = hypot(x, y) || 1, c = C(x * 36.4 / r, y * 36.4 / r, z); return max(S.d(x, y, z), min(c.b - P.bar / 2, 13.2 - P.third - abs(z))); } },
  { id: 'model', way: 2, t: 'Your model, open', say: 'You bring an STL file, the cells do the rest. This duck stands for it.', shape: 'duck', on: 'skin', n: 130, bar: 2.8, soft: 1.1, third: ['Wall', 1.2, 5, 2.6], pal: ['#f2b632'], use: 'Any figure as a light net', f: null },
  { id: 'groove', way: 2, t: 'Your model, engraved', say: 'The model stays solid. The borders between cells become grooves.', shape: 'duck', on: 'skin', n: 110, bar: 1.8, third: ['Groove depth', 0.5, 5, 2], pal: ['#e8d9b5', '#d9b98a', '#c89f6d', '#b98958'], use: 'Turtle, giraffe, football',
    f: ({ S, C, P }) => (x, y, z) => { const d = S.d(x, y, z); if (d > 2 || d < -P.third - 3) return d; return max(d, min(P.bar / 2 - C(x, y, z).b, d + P.third)); } },
  { id: 'pieces', way: 2, t: 'Shell in pieces', say: 'Every cell is a loose tile. For a puzzle, a mosaic or several colours.', shape: 'ball', on: 'skin', n: 40, bar: 2.2, soft: 0.8, third: ['Wall', 1.2, 8, 5], pal: ['#e4572e', '#17bebb', '#ffc914', '#2e282a', '#76b041'], use: '3D puzzle, mosaic',
    f: ({ S, C, P }) => (x, y, z) => { const d = S.d(x, y, z), s = shell(d, P.third); return s > 2 ? s : max(s, P.bar / 2 - C(x, y, z).b); } },
  { id: 'foam', way: 3, t: 'Open foam', say: 'Only the edges where bubbles meet stay, so you can look through.', shape: 'cube', on: 'in', n: 45, bar: 4.4, third: ['Evenness', 0, 8, 4], pal: ['#4f6d9a'], use: 'Sculpture, light part, filter',
    f: ({ S, C, P }) => (x, y, z) => { const d = S.d(x, y, z); if (d > 1.5) return d; const c = C(x, y, z); return strut(d, c, P.bar / 2); } },
  { id: 'sponge', way: 3, t: 'Cut bubbles', say: 'Closed bubbles, cut by a shape. You see bowls of different depth.', shape: 'cube', on: 'in', n: 70, bar: 2.4, soft: 1.8, third: ['Evenness', 0, 8, 2], pal: ['#e2a33a'], use: 'Stand, soap dish, bookend',
    f: ({ S, C, P }) => (x, y, z) => { const d = S.d(x, y, z); return d > 1.5 ? d : max(d, C(x, y, z).b - P.bar / 2); } },
  { id: 'stones', way: 3, t: 'Loose stones', say: 'Every bubble is a solid stone. Together they fill the shape.', shape: 'cube', on: 'in', n: 30, bar: 4, soft: 1.2, third: ['Evenness', 0, 8, 3], pal: ['#e07a5f', '#f2cc8f', '#81b29a', '#3d405b', '#c9ada7'], use: 'Stacking game, 3D puzzle',
    f: ({ S, C, P }) => (x, y, z) => { const d = S.d(x, y, z); return d > 1.5 ? d : max(d, P.bar / 2 - C(x, y, z).b); } },
  { id: 'cluster', way: 3, t: 'Heart of bubbles', say: 'No cut at all: whole cells that lie in the shape are kept.', shape: 'heart', on: 'around', az: -1.3, n: 480, bar: 1.6, soft: 0.9, third: ['Evenness', 0, 8, 3], pal: ['#c9184a', '#ff4d6d', '#a4133c', '#ff8fa3'], use: 'Gift, figure, logo in 3D',
    f: ({ S, C, P, pts }) => { const inn = pts.map((p) => S.d(...p) < 1); return (x, y, z) => { const c = C(x, y, z); return min(inn[c.i] ? P.bar / 2 - c.b : P.bar / 2 + c.raw, S.d(x, y, z) + 10); }; } },
  { id: 'filled', way: 3, t: 'Your model in foam', say: 'Way 2 and way 3 together: the model is cut out of open foam.', shape: 'duck', on: 'in', n: 170, bar: 3.4, third: ['Evenness', 0, 8, 4], pal: ['#f2b632'], use: 'Light figure that stays strong',
    f: ({ S, C, P }) => (x, y, z) => { const d = S.d(x, y, z); if (d > 1.5) return d; const c = C(x, y, z); return strut(d, c, P.bar / 2); } },
  { id: 'coral', way: 3, t: 'Coral', say: 'Large bubbles inside, small ones outside. The cut leaves loose ends, on purpose.', shape: 'ball', on: 'in', n: 240, bar: 2.8, third: ['Evenness', 0, 8, 1], small: (p) => (hypot(...p) / 45) ** 6 + 0.02, pal: ['#f28482'], use: 'Lamp, decoration',
    f: ({ S, C, P }) => (x, y, z) => { const d = S.d(x, y, z); if (d > 1.5) return d; const c = C(x, y, z); return max(d, (sqrt(c.b * c.b + c.c * c.c) - P.bar / 2) * 0.9); } }
];
const wave = ([x, y]) => 0.5 + 0.5 * sin(x / 13 + 1.6 * sin(y / 17));
const net = ({ S, C, P }) => (x, y, z) => { // open cells in a shell, with rims and a floor where the shape has them
  const d = S.d(x, y, z), s = shell(d, P.third), [lo, hi] = S.open || [null, null], cut = max(lo === null ? -1e3 : lo - z, hi === null ? -1e3 : z - hi, S.floor === undefined ? -1e3 : S.floor - z);
  if (max(s, cut) > 2.5 && !(S.floor !== undefined && d < 0 && z < S.floor + 4)) return max(s, cut);
  const rim = min(lo === null ? 1e3 : z - lo - 4, hi === null ? 1e3 : hi - 4 - z, S.floor === undefined ? 1e3 : z - S.floor - 4);
  let v = max(s, min(C(x, y, z).b - P.bar / 2, rim)); if (S.floor !== undefined) v = min(v, max(d, z - S.floor - 3)); return max(v, cut);
};

// surface nets: one point in each grid cube the surface passes, one square for each crossed grid edge
export const build = (idea, p = {}, res = 90) => {
  const t0 = performance.now(), S = SHAPES[idea.shape], P = { n: p.n ?? idea.n, bar: p.bar ?? idea.bar, third: p.third ?? idea.third[3] }, seed = p.seed ?? 1;
  const box = S.flat ? [S.box[0], S.box[1], idea.top / 2] : S.box, zc = S.flat ? idea.top / 2 : 0, evens = idea.third[0] === 'Evenness' ? P.third : 4;
  const around = idea.on === 'around', T = around ? { d: () => -1, box: box.map((q) => q + 6) } : S;
  const pts = seedsOf(T, idea.on === 'skin' ? 'skin' : 'in', P.n, { seed, even: Math.round(evens), small: idea.small });
  const reach = max(P.bar, 3) + 6 + (idea.soft || 0) * 4, more = around ? 16 : 6, C = cellsOf(pts, [box[0] + more, box[1] + more, S.flat ? 6 : box[2] + more], reach, idea.soft || 0), ctx = { S, C, P, pts }, f = (idea.f || net)(ctx);
  const pad = around ? 14 : 2, h = 2 * max(...box) / res, N = box.map((q) => Math.ceil(2 * (q + pad) / h) + 2), o = [-(box[0] + pad), -(box[1] + pad), zc - box[2] - pad], [A, B, D] = N, V = new Float32Array(A * B * D);
  for (let k = 0, q = 0; k < D; k++) for (let j = 0; j < B; j++) for (let i = 0; i < A; i++, q++) V[q] = f(o[0] + i * h, o[1] + j * h, o[2] + k * h);
  const id = new Int32Array(A * B * D).fill(-1), pos = [], idx = [], cell = [], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], off = [0, 1, A, A + 1, A * B, A * B + 1, A * B + A, A * B + A + 1];
  for (let k = 0; k < D - 1; k++) for (let j = 0; j < B - 1; j++) for (let i = 0; i < A - 1; i++) {
    const q = (k * B + j) * A + i; let m = 0; for (let e = 0; e < 8; e++) if (V[q + off[e]] < 0) m |= 1 << e; if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, n = 0; for (const [a, b] of E) if ((m >> a & 1) !== (m >> b & 1)) { const u = V[q + off[a]], v = V[q + off[b]], t = u / (u - v); x += mix(a & 1, b & 1, t); y += mix(a >> 1 & 1, b >> 1 & 1, t); z += mix(a >> 2, b >> 2, t); n++; }
    id[q] = pos.length / 3; pos.push(o[0] + (i + x / n) * h, o[1] + (j + y / n) * h, o[2] + (k + z / n) * h);
  }
  const quad = (a, b, c, d, flip) => { a = id[a]; b = id[b]; c = id[c]; d = id[d]; if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < D - 1; k++) for (let j = 1; j < B - 1; j++) for (let i = 1; i < A - 1; i++) {
    const q = (k * B + j) * A + i, s = V[q] < 0;
    if (s !== V[q + 1] < 0) quad(q - A - A * B, q - A * B, q, q - A, !s); if (s !== V[q + A] < 0) quad(q - 1 - A * B, q - 1, q, q - A * B, !s); if (s !== V[q + A * B] < 0) quad(q - 1 - A, q - A, q, q - 1, !s);
  }
  const nor = new Float32Array(pos.length); for (let t = 0; t < idx.length; t += 3) { const [a, b, c] = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3], u = [0, 1, 2].map((e) => pos[b + e] - pos[a + e]), v = [0, 1, 2].map((e) => pos[c + e] - pos[a + e]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const w of [a, b, c]) for (let e = 0; e < 3; e++) nor[w + e] += n[e]; }
  // colour of each point: its cell, and how deep it lies in the shape
  const rgb = idea.pal.map((c) => [1, 3, 5].map((e) => parseInt(c.slice(e, e + 2), 16) / 255)), tint = idea.tint?.(ctx), col = new Float32Array(pos.length), deep = new Float32Array(pos.length / 3), R = max(...box);
  for (let t = 0; t < deep.length; t++) {
    const [x, y, z] = [pos[t * 3], pos[t * 3 + 1], pos[t * 3 + 2]], i = C(x, y, S.flat ? 0 : z).i, g = tint ? min(0.999, max(0, tint(i))) * (rgb.length - 1) : hash(i + 9) * rgb.length, a = rgb[floor(g)], b = tint ? rgb[min(rgb.length - 1, floor(g) + 1)] : a;
    for (let e = 0; e < 3; e++) col[t * 3 + e] = mix(a[e], b[e], tint ? g - floor(g) : 0); 
    deep[t] = S.flat ? min(1, max(0, 1 - z / (idea.top * 0.55))) * 0.7 : min(1, max(0, -S.d(x, y, z) / (idea.way === 3 ? R * 0.8 : 3.5)));
  }
  return { pos: new Float32Array(pos), nor, col, deep, idx: new Uint32Array(idx), centre: [0, 0, zc], radius: hypot(...box), size: box.map((q) => Math.round(q * 2)), ms: performance.now() - t0, h, pts, P };
};
// every edge of a closed mesh has as many triangles in one direction as in the other
export const check = (m) => { const e = new Map(), k = m.pos.length / 3; for (let t = 0; t < m.idx.length; t += 3) for (let s = 0; s < 3; s++) { const a = m.idx[t + s], b = m.idx[t + (s + 1) % 3], key = a < b ? a * k + b : b * k + a, v = e.get(key) || [0, 0]; v[a < b ? 0 : 1]++; e.set(key, v); } let open = 0, crowded = 0; for (const [a, b] of e.values()) { if (a !== b) open++; if (a + b > 2) crowded++; } return { open, crowded }; };
