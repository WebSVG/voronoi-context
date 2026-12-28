// Tools for drawing the candidates. Every outline comes from points or formulas written here, nothing is traced.
import { voronoi, clipToRegion, centroid, inside, bounds, cleanRegion, area, random } from '../../../../../../voronoi/engine/index.js';
export { random, inside };
export const PI = Math.PI;
// closed smooth curve through points; a third value of 1 makes a sharp corner
export const S = (P, n = 10) => {
  const N = P.length, out = [], at = (i) => P[(i + N) % N];
  for (let i = 0; i < N; i++) {
    const b = at(i), c = at(i + 1), a = b[2] ? b : at(i - 1), d = c[2] ? c : at(i + 2);
    for (let k = 0; k < n; k++) { const t = k / n, f = (j) => { const m1 = (c[j] - a[j]) / 2, m2 = (d[j] - b[j]) / 2; return (2 * t ** 3 - 3 * t * t + 1) * b[j] + (t ** 3 - 2 * t * t + t) * m1 + (3 * t * t - 2 * t ** 3) * c[j] + (t ** 3 - t * t) * m2; }; out.push([f(0), f(1)]); }
  }
  return out;
};
// open smooth line through points
export const L = (P, n = 10) => { const out = []; for (let i = 0; i + 1 < P.length; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } } out.push(P[P.length - 1].slice(0, 2)); return out; };
// right half from the top of the axis to its bottom; the left half is its mirror image
export const mirror = (H) => S([...H, ...H.filter((p) => Math.abs(p[0]) > 1e-9).reverse().map(([x, y, c]) => [-x, y, c])]);
export const flip = (r) => r.map(([x, y]) => [-x, y]).reverse();
export const both = (...rings) => rings.flatMap((r) => [r, flip(r)]);
// a line that gets thinner from width a to width b, with round ends
export const limb = (P, a, b) => {
  const l = L(P), n = l.length, A = [], B = [], dir = (i) => { const p = l[Math.max(0, i - 1)], q = l[Math.min(n - 1, i + 1)], d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
  l.forEach((p, i) => { const r = (a + (b - a) * i / (n - 1)) / 2, [x, y] = dir(i); A.push([p[0] - y * r, p[1] + x * r]); B.push([p[0] + y * r, p[1] - x * r]); });
  const [ex, ey] = dir(n - 1), e = l[n - 1], r = b / 2, cap = [1, 2, 3, 4, 5].map((k) => { const t = PI / 2 - PI * k / 6; return [e[0] + r * (ex * Math.cos(t) - ey * Math.sin(t)), e[1] + r * (ey * Math.cos(t) + ex * Math.sin(t))]; });
  return [...A, ...cap, ...B.reverse()];
};
export const ring = (cx, cy, rx, ry = rx, n = 72) => Array.from({ length: n }, (_, i) => [cx + rx * Math.cos(2 * PI * i / n), cy + ry * Math.sin(2 * PI * i / n)]);
export const polar = (f, n = 360) => Array.from({ length: n }, (_, i) => { const a = 2 * PI * i / n - PI / 2, r = f(2 * PI * i / n); return [r * Math.cos(a), r * Math.sin(a)]; });
export const box = (x, y, w, h, r = 0) => r ? [[x + w - r, y + r, -PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, PI / 2], [x + r, y + r, PI]].flatMap(([a, b, t]) => Array.from({ length: 9 }, (_, i) => [a + r * Math.cos(t + i * PI / 16), b + r * Math.sin(t + i * PI / 16)])) : [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// join overlapping parts, then cut the holes
export const shape = (parts, holes = []) => {
  const up = (r) => area(r) > 0 ? r : [...r].reverse();
  return [...cleanRegion(parts.map(up), 'nonzero'), ...holes.map((r) => up(r).reverse())];
};
export const edge = (rings) => ([x, y]) => { let m = Infinity; for (const r of rings) for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], dx = b[0] - a[0], dy = b[1] - a[1], q = dx * dx + dy * dy, t = q ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / q)) : 0, d = (a[0] + t * dx - x) ** 2 + (a[1] + t * dy - y) ** 2; if (d < m) m = d; } return Math.sqrt(m); };
// centres: `size` gives the relative cell size at a place, `keep` stays where it is
export const fill = (rings, count, { size = () => 1, keep = [], seed = 1, smooth = 3, tries = 14 } = {}) => {
  const b = bounds(rings), rnd = random(seed * 7919), pick = () => [b.x0 + rnd() * b.w, b.y0 + rnd() * b.h];
  let least = Infinity; for (let i = 0; i < 3000; i++) { const p = pick(); if (inside(p, rings)) least = Math.min(least, size(p)); }
  let pts = keep.filter((p) => inside(p, rings)); const fixed = pts.length;
  while (pts.length < count) {
    let best = null, bd = -1;
    for (let t = 0; t < tries; t++) {
      let p = null, k = 1; for (let g = 0; g < 3000; g++) { const q = pick(); if (!inside(q, rings)) continue; k = size(q); if (rnd() < (least / k) ** 2) { p = q; break; } }
      if (!p) continue; let d = Infinity; for (const q of pts) d = Math.min(d, (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2);
      d /= k * k; if (d > bd) { bd = d; best = p; }
    }
    if (!best) break; pts.push(best);
  }
  for (let s = 0; s < smooth; s++) pts = voronoi(pts.map(([x, y]) => [x - b.x0, y - b.y0]), b.w, b.h).map((c, i) => {
    if (i < fixed || c.length < 3) return pts[i];
    const r = clipToRegion(c, rings.map((r) => r.map(([x, y]) => [x - b.x0, y - b.y0]))); if (!r.length) return pts[i];
    const q = centroid(r), p = [q[0] + b.x0, q[1] + b.y0]; return inside(p, rings) ? p : pts[i];
  });
  return pts;
};
export const twin = (pts) => pts.filter((p) => p[0] > 0.6).flatMap(([x, y]) => [[x, y], [-x, y]]);
const r4 = (v) => +v.toFixed(4);
// drop points that change the outline by less than `tol`
const thin = (r, tol) => { const go = (a, b) => { let m = 0, k = -1; const p = r[a], q = r[b], l = Math.hypot(q[0] - p[0], q[1] - p[1]); for (let i = a + 1; i < b; i++) { const d = l ? Math.abs((q[0] - p[0]) * (r[i][1] - p[1]) - (q[1] - p[1]) * (r[i][0] - p[0])) / l : Math.hypot(r[i][0] - p[0], r[i][1] - p[1]); if (d > m) { m = d; k = i; } } return m > tol ? [...go(a, k), ...go(k, b)] : [p]; }; const h = r.length >> 1; const back = [...r, r[0]]; const old = r; r = back; const out = [...go(0, h), ...go(h, back.length - 1)]; r = old; return out; };
/** a design of the editor from an outline and centres in any unit; `w` is the width in mm */
export const design = (name, rings, pts, w, set) => {
  const b = bounds(rings), k = w / b.w;
  return { w: +w.toFixed(1), h: +(b.h * k).toFixed(1), lock: true, shape: 'custom', custom: { name, rings: rings.map((r) => thin(r, 0.05 / k).map(([x, y]) => [r4((x - b.x0) / b.w), r4((y - b.y0) / b.h)])).filter((r) => r.length > 2) }, count: pts.length, even: 1, edited: true, pts: pts.map(([x, y]) => [r4((x - b.x0) / b.w), r4((y - b.y0) / b.h)]), ...set };
};
