// The rule of our engine for cells below the net (START, ROOM in core/src/foam.rs), and the same cells after they settled. Flat wall, widths of a cell. node settle.mjs
import { cell, area, body, dice } from './cells.mjs';
import { writeFileSync } from 'node:fs';
const L = 6, size = [L, L], START = 0.65, ROOM = 0.8;
const far = (a, b) => { let s = (a[2] - b[2]) ** 2; for (const k of [0, 1]) { let d = Math.abs(a[k] - b[k]); d = Math.min(d, L - d); s += d * d; } return Math.sqrt(s); };
export const front = (seed) => { const r = dice(seed), out = []; while (out.length < L * L) { let best, m = -1; for (let t = 0; t < 12; t++) { const p = [r() * L, r() * L, 0], d = Math.min(9, ...out.map((q) => far(p, q))); if (d > m) { m = d; best = p; } } out.push(best); } return out; };
export const fill = (net, depth, seed) => { const r = dice(seed * 77), out = [...net]; for (let z = START; z <= depth; z += 1 / 60 / L / L) { const p = [r() * L, r() * L, z]; if (out.every((q) => far(p, q) >= ROOM)) out.push(p); } return out; };
export const settle = (seeds, n, depth, steps) => { let s = seeds.map((p) => [...p]); for (let t = 0; t < steps; t++) s = s.map((p, i) => { if (i < n) return p; const m = body(cell(s, i, size, depth), p).m; return [(m[0] + L) % L, (m[1] + L) % L, Math.min(depth, Math.max(START, m[2]))]; }); return s; };
const look = (s, n, depth) => { let whole = 0, sides = 0, small = 0, faces = 0, short = 0, edges = 0, shown = 0; const v = [];
  s.forEach((p, i) => { const c = cell(s, i, size, depth), lo = c.some((x) => x.n === -1), hi = c.some((x) => x.n === -2); if (i >= n && lo) shown += area(c.find((x) => x.n === -1).p) / L / L; if (!lo && !hi) { whole++; faces += c.length; } if (i >= n) v.push(body(c, p).v);
    for (const x of c) if (x.n >= 0) { let per = 0; x.p.forEach((a, k) => { const b = x.p[(k + 1) % x.p.length], l = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); per += l; edges++; if (l < 0.13) short++; }); sides++; if (2 * area(x.p) / per < 0.15) small++; } });
  const m = v.reduce((a, b) => a + b, 0) / v.length, sd = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length);
  return { cells: s.length, whole, shown, faces: whole ? faces / whole : 0, small: small / sides, short: short / edges, uneven: sd / m }; };
if (process.argv[1].endsWith('settle.mjs')) {
  const rows = [];
  for (const depth of [0.8, 1.0, 1.2, 1.45, 1.6, 2.0, 2.5]) for (const kind of ['as today', 'settled']) { const l = [1, 2, 3].map((k) => { const net = front(k); let s = fill(net, depth, k); if (kind === 'settled') s = settle(s, net.length, depth, 25); return look(s, net.length, depth); });
    const a = { depth, kind }; for (const k of Object.keys(l[0])) a[k] = +(l.reduce((x, y) => x + y[k], 0) / l.length).toFixed(3); rows.push(a); }
  console.table(rows); writeFileSync('../data/settle.json', JSON.stringify(rows, null, 1) + '\n');
}
