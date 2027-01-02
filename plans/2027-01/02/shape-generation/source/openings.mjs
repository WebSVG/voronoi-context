// Which seed placement prints without support? node openings.mjs <out.json>
// A wall 250 × 100 mm, 90 cells, bars of 2 mm, unrolled. For each opening: how wide is the part of its upper edge that is flatter
// than 45° and has nothing below? That is the bridge the printer has to make. Only the seeds change, the cells are ordinary ones,
// so today's engine can build every one of them. over10good counts only what is flatter than 30°, as a well set printer may manage. Corners are sharp here. Rounded ones are a little better.
import { writeFileSync } from "node:fs"; import { pathToFileURL } from "node:url";
const W = 250, H = 100, N = 90, BAR = 2;
const rnd = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const cut = (p, nx, ny, c) => { const o = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], u = nx * a[0] + ny * a[1] - c, v = nx * b[0] + ny * b[1] - c; if (u <= 0) o.push(a); if (u * v < 0) { const t = u / (u - v); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); return o; };
/** the opening of each cell. The wall closes in a ring, so the left end meets the right one. ky: distances up count so much */
export const openings = (s, bar = BAR, ky = 1) => s.map(([x, y], i) => { let p = [[x - W / 2, bar], [x + W / 2, bar], [x + W / 2, H - bar], [x - W / 2, H - bar]]; s.forEach((q, j) => { for (const k of [-W, 0, W]) { if (j === i && !k) continue; const dx = q[0] + k - x, dy = (q[1] - y) * ky * ky, l = Math.hypot(dx, dy); if (!l) continue; p = cut(p, dx / l, dy / l, (((q[0] + k) ** 2 - x * x) + (q[1] ** 2 - y * y) * ky * ky) / 2 / l - bar / 2); } }); return p; });
/** the widest flat piece of the upper edge */
export const span = (p, flat = 0.999) => { let best = 0, run = 0; const n = p.length; for (let t = 0; t < n * 2; t++) { const a = p[t % n], b = p[(t + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1]; if (dx < 0 && Math.abs(dy) < -dx * flat) { run = Math.min(run - dx, W); best = Math.max(best, run); } else run = 0; } return best; };
const spread = (n, even, r, k = 1) => { const o = []; while (o.length < n) { let b, bd = -1; for (let t = 0; t < even; t++) { const p = [r() * W, r() * H]; let d = 1e9; for (const q of o) { let dx = Math.abs(p[0] - q[0]); dx = Math.min(dx, W - dx); d = Math.min(d, Math.hypot(dx, (p[1] - q[1]) * k)); } if (d > bd) { bd = d; b = p; } } o.push(b); } return o; };
/** each seed moves to the middle of its cell, a few times */
const relax = (s, n, k) => { for (let t = 0; t < n; t++) s = openings(s, 1e-6, k).map((p) => { let a = 0, x = 0, y = 0; p.forEach((q, i) => { const r = p[(i + 1) % p.length], c = q[0] * r[1] - r[0] * q[1]; a += c; x += (q[0] + r[0]) * c; y += (q[1] + r[1]) * c; }); return [((x / a / 3) % W + W) % W, y / a / 3]; }); return s; };
// rows of seeds, every second one moved by half. tall: how much higher than wide a cell is
const rows = (nx, ny) => { const o = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) o.push([(i + (j % 2) / 2) * W / nx, (j + 0.5) * H / ny]); return o; };
// every seed moves by up to that share of the way to its neighbour
const shake = (k, r) => rows(8, 11).map(([x, y]) => [(x + (r() * 2 - 1) * k * W / 16 + W) % W, y + (r() * 2 - 1) * k * H / 11]);
export const KINDS = {
  'By chance': (r) => spread(N, 1, r), 'Even': (r) => relax(spread(N, 6, r), 8, 1), 'Even, 1.3 times as tall': (r) => relax(spread(N, 6, r, 1 / 1.3), 8, 1 / 1.3), 'Even, 1.6 times as tall': (r) => relax(spread(N, 6, r, 1 / 1.6), 8, 1 / 1.6), 'Even, twice as tall': (r) => relax(spread(N, 6, r, 0.5), 8, 0.5),
'Honeycomb, point up': () => rows(10, 9), 'Honeycomb, flat top': () => { const a = Math.sqrt(W * H / N / 0.866), nx = Math.round(W / (a * 0.866) / 2) * 2, o = []; for (let i = 0; i < nx; i++) for (let y = a * (i % 2 ? 0.75 : 0.25); y < H; y += a) o.push([(i + 0.5) * W / nx, y]); return o; }, 'Steep honeycomb': () => rows(8, 11), 'Steep honeycomb, a little shaken': (r) => shake(0.15, r), 'Steep honeycomb, shaken': (r) => shake(0.3, r), 'Steep honeycomb, shaken a lot': (r) => shake(0.5, r), 'Even, 180 cells': (r) => relax(spread(180, 6, r), 8, 1), 'Even, 300 cells': (r) => relax(spread(300, 6, r), 8, 1)
};
const run = () => { const out = Object.entries(KINDS).map(([name, make]) => { const l = [], good = [], runs = /^Honey|comb$/.test(name) ? 1 : 20; let cells = 0, pic; for (let s = 1; s <= runs; s++) { const seeds = make(rnd(s)), o = openings(seeds).filter((p) => p.length > 2); cells += seeds.length; pic ??= o; l.push(...o.map((p) => span(p))); good.push(...o.map((p) => span(p, 0.57))); } l.sort((a, b) => a - b); const q = (t) => +l[Math.min(l.length - 1, Math.floor(l.length * t))].toFixed(1); return { name, runs, cells: cells / runs, middle: q(0.5), worst5: q(0.95), largest: q(1), over10good: +(good.filter((v) => v > 10).length / good.length).toFixed(3), over10: +(l.filter((v) => v > 10).length / l.length).toFixed(3), pic: pic.map((p) => p.map((v) => v.map((c) => +c.toFixed(1)))) }; });
for (const { pic, ...o } of out) console.log(JSON.stringify(o));
writeFileSync(process.argv[2], JSON.stringify(out)); };
if (import.meta.url === pathToFileURL(process.argv[1]).href) run();
