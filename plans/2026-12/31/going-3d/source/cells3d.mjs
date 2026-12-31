// Exact 3D Voronoi cells by cutting a box with the middle planes, for the diagrams and a time check: node cells3d.mjs
import { random } from '../page/kit.js'; import { pathToFileURL } from 'node:url';
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// faces: [{ pts, to }], keeps n·p <= c
const cut = (faces, n, c, to) => {
  const out = [], rim = [];
  for (const f of faces) { const q = []; f.pts.forEach((a, i) => { const b = f.pts[(i + 1) % f.pts.length], u = dot(n, a) - c, v = dot(n, b) - c; if (u <= 0) q.push(a); if (u * v < 0) { const t = u / (u - v), p = [0, 1, 2].map((e) => a[e] + (b[e] - a[e]) * t); q.push(p); rim.push(p); } }); if (q.length > 2) out.push({ pts: q, to: f.to }); }
  if (rim.length < 3) return out.length === faces.length ? faces : out;
  const m = [0, 1, 2].map((e) => rim.reduce((s, p) => s + p[e], 0) / rim.length), x = sub(rim[0], m), y = cross(n, x), l = Math.sqrt(dot(y, y) / dot(x, x)) || 1, by = rim.map((p) => ({ p, a: Math.atan2(dot(sub(p, m), y) / l, dot(sub(p, m), x)) })).sort((a, b) => a.a - b.a);
  const ring = by.filter((e, i) => { const o = by[(i + by.length - 1) % by.length].p, d = sub(e.p, o); return dot(d, d) > 1e-16; }).map((e) => e.p); if (ring.length > 2) out.push({ pts: ring, to }); return out;
};
export const boxOf = (X, Y, Z) => [[[0, 0, 0], [0, Y, 0], [X, Y, 0], [X, 0, 0]], [[0, 0, Z], [X, 0, Z], [X, Y, Z], [0, Y, Z]], [[0, 0, 0], [X, 0, 0], [X, 0, Z], [0, 0, Z]], [[0, Y, 0], [0, Y, Z], [X, Y, Z], [X, Y, 0]], [[0, 0, 0], [0, 0, Z], [0, Y, Z], [0, Y, 0]], [[X, 0, 0], [X, Y, 0], [X, Y, Z], [X, 0, Z]]].map((pts) => ({ pts, to: -1 }));
export const cells = (sites, X, Y, Z, gap = 0) => sites.map((s, i) => {
  let f = boxOf(X, Y, Z); if (gap) f = [[1, 0, 0, X], [-1, 0, 0, 0], [0, 1, 0, Y], [0, -1, 0, 0], [0, 0, 1, Z], [0, 0, -1, 0]].reduce((g, [a, b, c, d]) => cut(g, [a, b, c], d - gap / 2, -1), f);
  for (const [j, d] of sites.map((q, j) => [j, Math.hypot(...sub(q, s))]).sort((a, b) => a[1] - b[1])) {
    if (j === i) continue; let r = 0; for (const g of f) for (const p of g.pts) r = Math.max(r, Math.hypot(...sub(p, s))); if (d / 2 - gap / 2 > r) break;
    const n = sub(sites[j], s).map((q) => q / d); f = cut(f, n, dot(n, s) + d / 2 - gap / 2, j); if (!f.length) break;
  }
  return f;
});
export const volume = (f) => f.reduce((s, { pts }) => { for (let i = 1; i < pts.length - 1; i++) s += Math.abs(0) + dot(pts[0], cross(pts[i], pts[i + 1])) / 6; return s; }, 0);
export const spread = (n, X, Y, Z, seed = 1, tries = 25) => { const r = random(seed), out = []; while (out.length < n) { let best, bd = -1; for (let t = 0; t < tries; t++) { const p = [r() * X, r() * Y, r() * Z], d = Math.min(1e9, ...out.map((q) => Math.hypot(...sub(p, q)))); if (d > bd) { bd = d; best = p; } } out.push(best); } return out; };
if (import.meta.url === pathToFileURL(process.argv[1]).href) for (const n of [30, 100, 300, 1000]) { const s = spread(n, 80, 80, 80, 3, 8), t = performance.now(), c = cells(s, 80, 80, 80), ms = performance.now() - t, faces = c.reduce((a, f) => a + f.length, 0) / n; console.log(`${n} cells: ${ms.toFixed(0)} ms, ${faces.toFixed(1)} faces each, volume ${(c.reduce((a, f) => a + Math.abs(volume(f)), 0) / 512000 * 100).toFixed(6)} % of the box`); }
