// Cells that follow the outline. The outline comes first, then every centre is the best of many tries.
// 1. Around each place, how thick is the shape? From that follow whole rows of cells along the outline, small at the edge and larger inside.
// 2. Centres are added one by one. Each time thousands of places are scored, and the best one wins.
// 3. Every centre then tries small moves and keeps those that improve its score.
// A score is good when a centre lies in the middle of its row and has room to its neighbours. Holes count as outline too.
import { bounds, inside, random, voronoi } from '../../../../../../voronoi/engine/index.js';
import { edge } from './kit.mjs';

/**
 * rings: outline with holes. size: cell size at the edge, in units of the outline. grow: how much larger each row further inside is.
 * rows: most rows from the edge to the middle. mirror: left and right alike, with the axis at x = 0. keep: centres that stay; they count as neighbours.
 * tries: places scored in total. where(p): use only this part.
 */
export const follow = (rings, { size, grow = 1.45, rows = 4, mirror = false, keep = [], seed = 1, tries = 9000, moves = 24, pull = 1.6, where = null }) => {
  const b = bounds(rings), rnd = random(seed * 7919), dist = edge(rings), side = Math.max(b.w, b.h), segs = rings.flatMap((r) => r.map((a, i) => [a, r[(i + 1) % r.length]])), step = side / 90;
  // thickness: the largest circle inside the shape that covers a place
  const discs = []; for (let y = b.y0 + step / 2; y < b.y0 + b.h; y += step) for (let x = b.x0 + step / 2; x < b.x0 + b.w; x += step) if (inside([x, y], rings)) discs.push([x, y, dist([x, y])]);
  discs.sort((p, q) => q[2] - p[2]);
  // straight in from the nearest edge until another edge is as near: that also finds the middle of very thin parts
  const inward = (p, d) => { let n = null, m = Infinity; for (const [q, r] of segs) { const x = r[0] - q[0], y = r[1] - q[1], l = x * x + y * y, t = l ? Math.max(0, Math.min(1, ((p[0] - q[0]) * x + (p[1] - q[1]) * y) / l)) : 0, e = [q[0] + t * x, q[1] + t * y], g = (e[0] - p[0]) ** 2 + (e[1] - p[1]) ** 2; if (g < m) { m = g; n = e; } } if (d < 1e-6) return d; let lo = d, hi = side; const u = [(p[0] - n[0]) / d, (p[1] - n[1]) / d]; for (let i = 0; i < 9; i++) { const t = (lo + hi) / 2, q = [n[0] + u[0] * t, n[1] + u[1] * t]; if (inside(q, rings) && dist(q) > t * 0.97) lo = t; else hi = t; } return lo; };
  const known = new Map(), fine = side / 240;
  const thick = (p, d) => { const key = Math.floor(p[0] / fine) + ',' + Math.floor(p[1] / fine); let T = known.get(key); if (T === undefined) { T = inward(p, d); for (const c of discs) { if (c[2] <= T) break; if ((c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 <= c[2] ** 2) { T = c[2]; break; } } known.set(key, T); } return Math.max(T, d); };
  // rows that fill the way from the edge to the middle exactly; the last one lies on the middle line
  const sums = Array.from({ length: rows }, (_, n) => { let s = 0; for (let j = 0; j < n; j++) s += grow ** j; return s + grow ** n / 2; });
  const plan = (p) => {
    const d = dist(p), T = Math.max(thick(p, d), 1e-6); let n = 0; for (let k = 1; k < rows; k++) if (Math.abs(Math.log(T / sums[k] / size)) < Math.abs(Math.log(T / sums[n] / size))) n = k;
    const s0 = T / sums[n]; let at = 0, best = null; for (let k = 0; k <= n; k++) { const s = s0 * grow ** k, c = k === n ? T : at + s / 2, off = Math.abs(d - c) / s; if (!best || off < best.off) best = { off, s }; at += s; } return best;
  };
  const ok = (p) => inside(p, rings) && (!where || where(p));
  const make = (x, y) => { if (mirror && x < 0) x = -x; const p = [x, y]; if (!ok(p)) return null; const { s, off } = plan(p); if (mirror && x < s * 0.28) { p[0] = 0; if (!ok(p)) return null; } return { x: p[0], y: p[1], s, off }; };
  const pool = []; for (let i = 0; i < tries * 8 && pool.length < tries; i++) { const c = make(b.x0 + rnd() * b.w, b.y0 + rnd() * b.h); if (c) pool.push(c); }
  const near = (c, q) => Math.hypot(c.x - q.x, c.y - q.y) / ((c.s + q.s) / 2), own = (c) => mirror && c.x > 0 ? 2 * c.x / c.s : 9;
  const all = keep.map(([x, y, s]) => ({ x, y, s: s || plan([x, y]).s, off: 0, fixed: true })), nk = all.length;
  const room = pool.map((c) => all.reduce((m, q) => Math.min(m, near(c, q)), own(c)));
  const add = (least) => { for (;;) {
    let w = -1, top = -Infinity; pool.forEach((c, i) => { if (room[i] < least) return; const v = -Math.min(room[i], 1.3) * 0.6 - pull * c.off; if (v > top) { top = v; w = i; } });
    if (w < 0) return; const c = { ...pool[w] }; all.push(c); pool.forEach((q, i) => { const d = near(q, c); if (d < room[i]) room[i] = d; });
  } };
  const cost = (c, self) => { let e = pull * c.off * c.off * 4; const o = own(c); if (o < 1.15) e += (1.15 - o) ** 2 * 6; for (const q of all) { if (q === self) continue; if (Math.abs(q.x - c.x) > 1.3 * (q.s + c.s) || Math.abs(q.y - c.y) > 1.3 * (q.s + c.s)) continue; const r = near(c, q); if (r < 1.25) e += (1.25 - r) ** 2 * 6; } return e; };
  const settle = (n) => { for (let k = 0; k < n; k++) for (let i = nk; i < all.length; i++) { const c = all[i]; let now = cost(c, c); for (let t = 0; t < 10; t++) { const r = c.s * 0.5 * (1 - k / n) + c.s * 0.04, m = make(all[i].x + (rnd() - 0.5) * 2 * r, all[i].y + (rnd() - 0.5) * 2 * r); if (!m) continue; const v = cost(m, all[i]); if (v < now) { now = v; all[i] = m; } } } };
  add(0.86); settle(moves);
  pool.forEach((c, i) => { room[i] = all.reduce((m, q) => Math.min(m, near(c, q)), own(c)); }); add(0.8); settle(moves >> 1);
  const out = all.slice(nk).map((c) => [c.x, c.y]);
  return mirror ? out.flatMap(([x, y]) => x > 0 ? [[x, y], [-x, y]] : [[x, y]]) : out;
};

// How squarely the walls between cells meet the outline: the mean difference from a right angle, in degrees. Any wall at any angle would give 45.
export const square = (d, region) => {
  const pts = d.pts.map(([u, v]) => [u * d.w, v * d.h]), segs = region.flatMap((r) => r.map((a, i) => [a, r[(i + 1) % r.length]])); let sum = 0, n = 0;
  voronoi(pts, d.w, d.h).forEach((c, i) => c.forEach((a, k) => {
    if (!(a[2] > i)) return; const e = c[(k + 1) % c.length], ux = e[0] - a[0], uy = e[1] - a[1];
    for (const [p, q] of segs) { const vx = q[0] - p[0], vy = q[1] - p[1], z = ux * vy - uy * vx; if (Math.abs(z) < 1e-12) continue; const t = ((p[0] - a[0]) * vy - (p[1] - a[1]) * vx) / z, w = ((p[0] - a[0]) * uy - (p[1] - a[1]) * ux) / z; if (t < 0 || t > 1 || w < 0 || w >= 1) continue; sum += Math.asin(Math.min(1, Math.abs(ux * vx + uy * vy) / Math.hypot(ux, uy) / Math.hypot(vx, vy))) * 180 / Math.PI; n++; }
  }));
  return n ? sum / n : 0;
};
