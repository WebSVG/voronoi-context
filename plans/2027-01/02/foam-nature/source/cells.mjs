// Exact Voronoi cells between two plates, z from 0 to high, repeating in x and y. A cell is a list of sides {n: other seed, or -1 and -2 for the plates, p: corners}
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/// keeps what has dot(n, x) <= d
function cut(sides, n, d, who) {
  if (!sides.some((s) => s.p.some((q) => dot(n, q) > d + 1e-9))) return sides;
  const out = [], rim = [];
  for (const s of sides) {
    const p = [], k = s.p.length;
    for (let i = 0; i < k; i++) {
      const a = s.p[i], b = s.p[(i + 1) % k], da = dot(n, a) - d, db = dot(n, b) - d;
      if (da <= 0) p.push(a);
      if ((da < 0 && db > 0) || (da > 0 && db < 0)) { const q = mix(a, b, da / (da - db)); p.push(q); rim.push(q); } else if (da === 0) rim.push(a);
    }
    if (p.length > 2) out.push({ n: s.n, p });
  }
  if (rim.length > 2) {
    const m = rim.reduce((a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], [0, 0, 0]).map((x) => x / rim.length);
    const u0 = Math.abs(n[0]) < 0.6 * Math.hypot(...n) ? [1, 0, 0] : [0, 1, 0], u = cross(n, u0), v = cross(n, u), lu = Math.hypot(...u), lv = Math.hypot(...v);
    const l = rim.map((q) => { const e = sub(q, m); return [Math.atan2(dot(e, v) / lv, dot(e, u) / lu), q]; }).sort((a, b) => a[0] - b[0]);
    const p = []; for (const [, q] of l) if (!p.length || Math.hypot(...sub(q, p[p.length - 1])) > 1e-9) p.push(q);
    while (p.length > 1 && Math.hypot(...sub(p[0], p[p.length - 1])) <= 1e-9) p.pop();
    if (p.length > 2) out.push({ n: who, p });
  }
  return out;
}
/// cell i. size = [x, y] of the part that repeats
export function cell(seeds, i, size, high) {
  const s = seeds[i], R = Math.max(size[0], size[1]), [x, y] = s;
  const c = [[x - R, y - R], [x + R, y - R], [x + R, y + R], [x - R, y + R]], lo = c.map((q) => [...q, 0]), hi = c.map((q) => [...q, high]);
  let sides = [{ n: -1, p: [...lo].reverse() }, { n: -2, p: hi }, ...[0, 1, 2, 3].map((k) => ({ n: -3, p: [lo[k], lo[(k + 1) % 4], hi[(k + 1) % 4], hi[k]] }))];
  const near = [];
  for (let j = 0; j < seeds.length; j++) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
    if (j === i && !a && !b) continue;
    const q = [seeds[j][0] + a * size[0], seeds[j][1] + b * size[1], seeds[j][2]], e = sub(q, s), d = dot(e, e); near.push([d, j, q, e]);
  }
  near.sort((a, b) => a[0] - b[0]);
  for (const [d, j, q, e] of near) {
    let far = 0; for (const t of sides) for (const c of t.p) { const g = sub(c, s); far = Math.max(far, dot(g, g)); }
    if (d > 4 * far) break;
    sides = cut(sides, e, (dot(q, q) - dot(s, s)) / 2, j);
  }
  return sides;
}
export const area = (p) => { let s = [0, 0, 0]; for (let i = 1; i < p.length - 1; i++) { const c = cross(sub(p[i], p[0]), sub(p[i + 1], p[0])); s = [s[0] + c[0], s[1] + c[1], s[2] + c[2]]; } return Math.hypot(...s) / 2; };
/// volume and middle
export function body(sides, s) {
  let v = 0, m = [0, 0, 0];
  for (const { p } of sides) for (let i = 1; i < p.length - 1; i++) { const a = sub(p[0], s), b = sub(p[i], s), c = sub(p[i + 1], s), w = Math.abs(dot(a, cross(b, c))) / 6; v += w; for (let k = 0; k < 3; k++) m[k] += w * (a[k] + b[k] + c[k]) / 4; }
  return { v, m: m.map((x, k) => s[k] + x / v) };
}
export const dice = (a) => () => { a |= 0; a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/// n layers of hexagons, each layer moved against the one below as in Fejes Toth's and Kelvin's foam. w² is the share of the plate of one cell
export function layers(n, high, w, out, cols = 4, rows = 4) {
  const a = w * Math.sqrt(2 / Math.sqrt(3)), b = a * Math.sqrt(3) / 2, size = [cols * a, rows * b], seeds = [];
  // out: thickness of the outer layers' seed planes, so that all cells are equally large
  const z = n === 1 ? [high / 2] : Array.from({ length: n }, (_, k) => out + (high - 2 * out) * k / (n - 1));
  // moved along a side by half a step: over the middle of an edge
  for (let k = 0; k < n; k++) for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) seeds.push([((c + (r % 2) / 2 + (k % 2) * 0.5) * a) % size[0], r * b, z[k]]);
  return { seeds, size };
}
