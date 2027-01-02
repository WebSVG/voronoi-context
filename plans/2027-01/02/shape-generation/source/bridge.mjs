// A bridge seen from the side: the same plastic, arranged in different ways. node bridge.mjs <out.json> [1|2|3]
// Plane stress on squares of 1 mm, E = 1, held at both lower ends, loaded evenly on the deck. Bars are drawn from the same seeds.
import { writeFileSync } from 'node:fs';
const W = 200, H = 60, RIM = 3, SHARE = 0.4, NU = 0.35;
const rnd = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// stiffness of one square
const KE = (() => {
  const k = [1 / 2 - NU / 6, 1 / 8 + NU / 8, -1 / 4 - NU / 12, -1 / 8 + 3 * NU / 8, -1 / 4 + NU / 12, -1 / 8 - NU / 8, NU / 6, 1 / 8 - 3 * NU / 8], m = [[0, 1, 2, 3, 4, 5, 6, 7], [1, 0, 7, 6, 5, 4, 3, 2], [2, 7, 0, 5, 6, 3, 4, 1], [3, 6, 5, 0, 7, 2, 1, 4], [4, 5, 6, 7, 0, 1, 2, 3], [5, 4, 3, 2, 1, 0, 7, 6], [6, 3, 4, 1, 2, 7, 0, 5], [7, 2, 1, 4, 3, 6, 5, 0]];
  return m.map((r) => r.map((i) => k[i] / (1 - NU * NU)));
})();
/** how far the deck goes down on average for a load of 1, and the stress energy of each square */
export function solve(x, s, last) {
  const w = W * s, h = H * s, nn = (w + 1) * (h + 1), node = (i, j) => j * (w + 1) + i, u = last?.slice() ?? new Float64Array(nn * 2), f = new Float64Array(nn * 2), fix = new Uint8Array(nn * 2);
  for (let i = 0; i <= w; i++) f[node(i, h) * 2 + 1] = -1 / (w + 1);
  for (let i = 0; i <= 6 * s; i++) { fix[node(i, 0) * 2 + 1] = 1; fix[node(w - i, 0) * 2 + 1] = 1; } fix[node(0, 0) * 2] = 1;
  const dofs = (i, j) => { const a = node(i, j), b = a + w + 1; return [a * 2, a * 2 + 1, a * 2 + 2, a * 2 + 3, b * 2 + 2, b * 2 + 3, b * 2, b * 2 + 1]; };
  const some = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (x[j * w + i] > 0) some.push(j * w + i);
  const mul = (v, out) => { out.fill(0); for (const c of some) { const e = x[c], a = (c + Math.floor(c / w)) * 2, b = a + 2 * (w + 1), v0 = v[a], v1 = v[a + 1], v2 = v[a + 2], v3 = v[a + 3], v4 = v[b + 2], v5 = v[b + 3], v6 = v[b], v7 = v[b + 1]; const at = [a, a + 1, a + 2, a + 3, b + 2, b + 3, b, b + 1]; for (let r = 0; r < 8; r++) { const K = KE[r]; out[at[r]] += e * (K[0] * v0 + K[1] * v1 + K[2] * v2 + K[3] * v3 + K[4] * v4 + K[5] * v5 + K[6] * v6 + K[7] * v7); } } for (let q = 0; q < out.length; q++) if (fix[q]) out[q] = 0; };
  const diag = new Float64Array(nn * 2), r = new Float64Array(nn * 2), q = new Float64Array(nn * 2), z = new Float64Array(nn * 2), p = new Float64Array(nn * 2);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) dofs(i, j).forEach((d, k) => { diag[d] += x[j * w + i] * KE[k][k]; });
  mul(u, r); let rz = 0, ff = 0; for (let k = 0; k < r.length; k++) { r[k] = fix[k] ? 0 : f[k] - r[k]; z[k] = diag[k] ? r[k] / diag[k] : 0; p[k] = z[k]; rz += r[k] * z[k]; ff += diag[k] ? f[k] * f[k] / diag[k] : 0; }
  for (let it = 0; it < 20000 && rz > ff * 1e-9; it++) { mul(p, q); let pq = 0; for (let k = 0; k < p.length; k++) pq += p[k] * q[k]; const a = rz / pq; let n = 0; for (let k = 0; k < p.length; k++) { u[k] += a * p[k]; r[k] -= a * q[k]; z[k] = diag[k] ? r[k] / diag[k] : 0; n += r[k] * z[k]; } const b = n / rz; for (let k = 0; k < p.length; k++) p[k] = z[k] + b * p[k]; rz = n; }
  let c = 0; for (let k = 0; k < u.length; k++) c += f[k] * u[k];
  const e = new Float64Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = dofs(i, j); let t = 0; for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) t += u[d[a]] * KE[a][b] * u[d[b]]; e[j * w + i] = t; }
  return { c, e, u };
}
const spread = (n, even, seed, dens = () => 1) => { const r = rnd(seed), out = []; while (out.length < n) { let best, bd = -1; for (let t = 0; t < even; t++) { const p = [r() * W, r() * H], k = Math.sqrt(dens(...p)); let d = 1e9; for (const q of out) d = Math.min(d, Math.hypot(p[0] - q[0], p[1] - q[1])); d *= k; if (d > bd) { bd = d; best = p; } } out.push(best); } return out; };
/** moves each seed to the middle of its cell, weighted */
const relax = (s, times, dens = () => 1) => { for (let t = 0; t < times; t++) { const a = s.map(() => [0, 0, 0]); for (let y = 0.5; y < H; y++) for (let x = 0.5; x < W; x++) { let b = 0, d = 1e9; s.forEach((q, i) => { const e = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (e < d) { d = e; b = i; } }); const k = dens(x, y); a[b][0] += x * k; a[b][1] += y * k; a[b][2] += k; } s = s.map((q, i) => a[i][2] ? [a[i][0] / a[i][2], a[i][1] / a[i][2]] : q); } return s; };
// how far each square is from the middle of a bar, in half bars. wide(x, y): how thick a bar is there, compared with the others
const walls = (s, S, wide = () => 1) => { const o = []; for (let j = 0; j < H * S; j++) for (let i = 0; i < W * S; i++) { const x = (i + 0.5) / S, y = (j + 0.5) / S; let a = -1, d = 1e9; s.forEach((q, k) => { const e = Math.hypot(q[0] - x, q[1] - y); if (e < d) { d = e; a = k; } }); let m = 1e9; s.forEach((q, k) => { if (k === a) return; const l = Math.hypot(q[0] - s[a][0], q[1] - s[a][1]); m = Math.min(m, ((q[0] - x) ** 2 + (q[1] - y) ** 2 - d * d) / 2 / l); }); o.push(m / wide(x, y)); } return o; };
// the same seeds joined by bars, instead of parted by them
const joined = (s, S) => { const own = [], n = 2, ww = W * n, hh = H * n; for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { let a = 0, d = 1e9; s.forEach((q, k) => { const e = (q[0] - (i + 0.5) / n) ** 2 + (q[1] - (j + 0.5) / n) ** 2; if (e < d) { d = e; a = k; } }); own.push(a); } const pairs = new Set(), add = (a, b) => { if (a !== b) pairs.add(Math.min(a, b) * 1000 + Math.max(a, b)); }; for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { if (i + 1 < ww) add(own[j * ww + i], own[j * ww + i + 1]); if (j + 1 < hh) add(own[j * ww + i], own[(j + 1) * ww + i]); }
  const l = [...pairs].map((p) => [s[Math.floor(p / 1000)], s[p % 1000]]), o = []; for (let j = 0; j < H * S; j++) for (let i = 0; i < W * S; i++) { const x = (i + 0.5) / S, y = (j + 0.5) / S; let m = 1e9; for (const [a, b] of l) { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); m = Math.min(m, Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy)); } o.push(m); } return o; };
// bars as thick as it takes for the wanted weight, with a closed rim around. At least so many squares wide
const EMPTY = 0;
const fill = (far, S) => { const rim = (i, j) => Math.min(i + 0.5, j + 0.5, W * S - i - 0.5, H * S - j - 0.5) / S < RIM; const make = (b) => far.map((d, k) => rim(k % (W * S), Math.floor(k / (W * S))) ? 1 : Math.max(0, Math.min(1, (b / 2 - d) * S + 0.5))), part = (x) => x.reduce((a, b) => a + b) / x.length; let a = 0, b = 40; for (let t = 0; t < 30; t++) { const m = (a + b) / 2; if (part(make(m)) < SHARE) a = m; else b = m; } return { x: make(b).map((v) => Math.max(EMPTY, v)), bar: b }; };
const pack = (x, S) => Array.from({ length: H * S }, (_, j) => { const l = []; let on = false; for (let i = 0; i < W * S; i++) { const v = x[j * W * S + i] > 0.5; if (v !== on) { l.push(i); on = v; } } if (on) l.push(W * S); return l; }), pack2 = (p) => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, pack(v, 2)]));
// without a number: honeycomb, the best shape, and the stress. With one: the patterns from that chance
const main = (to, number) => {
  const SEEDS = [+number], only = !number;
  const S = 2, t0 = Date.now(), full = solve(new Float64Array(W * S * H * S).fill(1), S), out = [], pics = {}, N = 60;
  const say = (name, x, more = {}) => { const { c } = solve(x, S), o = { name, stiff: +(full.c / c).toFixed(3), ...more }; out.push(o); pics[name] = x; console.log(`${((Date.now() - t0) / 1000).toFixed(0)} s`, JSON.stringify(o)); return o; };
  out.push({ name: 'A thinner closed plate', stiff: SHARE });
  // points on the rim, so that the bars end there
  const edge = []; for (let i = 0; i <= 14; i++) for (const y of [1.5, H - 1.5]) edge.push([1.5 + i * (W - 3) / 14, y]); for (const y of [15.75, 30, 44.25]) edge.push([1.5, y], [W - 1.5, y]);
  for (const seed of only ? [] : SEEDS) {
    const s0 = spread(N, 1, seed), s = relax(spread(N, 10, seed), 6); let r = fill(walls(s0, S), S); say('Voronoi, by chance', r.x, { seed, bar: +r.bar.toFixed(2) });
    r = fill(walls(s, S), S); say('Voronoi, even', r.x, { seed, bar: +r.bar.toFixed(2) });
    r = fill(joined(s.filter(([x, y]) => x > 8 && y > 8 && x < W - 8 && y < H - 8).concat(edge), S), S); say('The same seeds, joined', r.x, { seed, bar: +r.bar.toFixed(2) });
    // seeds and bars follow the stress of the closed plate
    const e = full.e, max = [...e].sort((a, b) => a - b)[Math.floor(e.length * 0.97)], at = (x, y) => { let t = 0, n = 0; for (let dy = -6; dy <= 6; dy += 3) for (let dx = -6; dx <= 6; dx += 3) { const i = Math.round((x + dx) * S), j = Math.round((y + dy) * S); if (i >= 0 && j >= 0 && i < W * S && j < H * S) { t += Math.min(1, e[j * W * S + i] / max); n++; } } return t / n; };
    const dens = (x, y) => 0.25 + 3 * at(x, y), g = relax(spread(N, 10, seed, dens), 6, dens); r = fill(walls(g, S, (x, y) => 0.5 + 1.5 * Math.sqrt(at(x, y))), S); say('Voronoi that follows the load', r.x, { seed, bar: +r.bar.toFixed(2) });
  }
  if (!only) { writeFileSync(to, JSON.stringify({ results: out.slice(1), pics: pack2(pics) })); return; }
  const hex = []; const a = Math.sqrt(W * H / N / 0.866); for (let j = 0, y = a * 0.433; y < H + a; y += a * 0.866, j++) for (let x = j % 2 ? 0 : a / 2; x < W + a; x += a) hex.push([x, y]); let r = fill(walls(hex, S), S); say('Honeycomb', r.x, { bar: +r.bar.toFixed(2) });
  // the known best of its kind: the computer moves plastic to where it carries, step by step (SIMP with a filter of 2.5 mm)
  const w = W, h = H, rim = (k) => { const i = k % w, j = Math.floor(k / w); return Math.min(i, j, w - 1 - i, h - 1 - j) < RIM; }; let x = new Float64Array(w * h).fill(SHARE), last; const R = 2.5;
  const soft = (v) => { const o = new Float64Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let s = 0, t = 0; for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) { const g = R - Math.hypot(b, c); if (g > 0 && i + c >= 0 && j + b >= 0 && i + c < w && j + b < h) { s += g; t += g * v[(j + b) * w + i + c]; } } o[j * w + i] = t / s; } return o; };
  for (let it = 0; it < 45; it++) { const y = soft(x).map((v, k) => rim(k) ? 1 : v), s = solve(y.map((v) => 1e-6 + v ** 3), 1, last); last = s.u; const g = soft(s.e.map((v, k) => 3 * y[k] ** 2 * v)); let lo = 0, hi = 1e9; while ((hi - lo) / (hi + lo) > 1e-4) { const m = (lo + hi) / 2, n = x.map((v, k) => Math.max(1e-3, Math.max(v - 0.2, Math.min(1, v + 0.2, v * Math.sqrt(g[k] / m))))); let t = 0; soft(n).forEach((v, k) => { t += rim(k) ? 1 : v; }); if (t / (w * h) > SHARE) lo = m; else { hi = m; } if (hi - lo < 1e-12) break; } const m = hi; x = x.map((v, k) => Math.max(1e-3, Math.max(v - 0.2, Math.min(1, v + 0.2, v * Math.sqrt(g[k] / m))))); }
  const y = soft(x).map((v, k) => rim(k) ? 1 : v), cut = (() => { let a = 0, b = 1; for (let t = 0; t < 30; t++) { const m = (a + b) / 2; if (y.reduce((s, v) => s + (v > m ? 1 : 0), 0) / y.length > SHARE) a = m; else b = m; } return b; })(), fine = new Float64Array(W * S * H * S).map((_, k) => { const i = k % (W * S), j = Math.floor(k / (W * S)); return y[Math.floor(j / S) * w + Math.floor(i / S)] > cut ? 1 : EMPTY; });
  say('Shaped by the load only', fine);
  // pictures as rows of runs, 1 mm squares are enough
  const one = full.e, top = [...one].sort((a, b) => a - b)[Math.floor(one.length * 0.97)];
  writeFileSync(to, JSON.stringify({ W, H, S, share: SHARE, cells: N, results: out, pics: pack2(pics), stress: Array.from({ length: 15 }, (_, j) => Array.from({ length: 50 }, (_, i) => +Math.min(1, one[Math.floor((j * 4 + 2) * S) * W * S + Math.floor((i * 4 + 2) * S)] / top).toFixed(2))) }));
};
main(process.argv[2], process.argv[3]);
