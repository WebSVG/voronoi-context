// Patterns on a piece that repeats to both sides, 200 x 115.47 mm: as lines for the pictures, as a field for the calculation.
export const W = 200, A = W / 12, H = A * Math.sqrt(3) / 2 * 8;
export const rnd = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const wr = (d, L) => d - L * Math.round(d / L);
export const near = (a, b) => [a[0] + wr(b[0] - a[0], W), a[1] + wr(b[1] - a[1], H)];
const dist = (a, b) => Math.hypot(wr(a[0] - b[0], W), wr(a[1] - b[1], H));
const mod = (v, L) => ((v % L) + L) % L;
/** how far each square is from the nearest line */
export function far(lines, nx, ny) {
  const o = new Float32Array(nx * ny).fill(1e9), hx = W / nx, hy = H / ny, R = 9;
  for (const [a, b] of lines) { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1e-12;
    for (let j = Math.floor((Math.min(a[1], b[1]) - R) / hy); j <= (Math.max(a[1], b[1]) + R) / hy; j++) for (let i = Math.floor((Math.min(a[0], b[0]) - R) / hx); i <= (Math.max(a[0], b[0]) + R) / hx; i++) {
      const x = (i + 0.5) * hx - a[0], y = (j + 0.5) * hy - a[1], t = Math.max(0, Math.min(1, (x * dx + y * dy) / l)), d = Math.hypot(x - t * dx, y - t * dy), k = mod(j, ny) * nx + mod(i, nx); if (d < o[k]) o[k] = d; } }
  return o; }
const lattice = () => { const s = []; for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) s.push([(i + (j % 2) / 2) * A, j * A * Math.sqrt(3) / 2]); return s; };
/** Voronoi and its counterpart, from triples of seeds whose circle holds no other seed */
export function both(s) {
  const n = s.length, tri = [], R = 40;
  for (let a = 0; a < n; a++) { const N = s.map((q, i) => [i, near(s[a], q)]).filter(([i, q]) => i !== a && Math.hypot(q[0] - s[a][0], q[1] - s[a][1]) < R).sort((p, q) => dist(p[1], s[a]) - dist(q[1], s[a])); const [ax, ay] = s[a];
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const [b, B] = N[i], [c, C] = N[j], bx = B[0] - ax, by = B[1] - ay, cx = C[0] - ax, cy = C[1] - ay, D = 2 * (bx * cy - by * cx); if (Math.abs(D) < 1e-6) continue;
      const ux = (cy * (bx * bx + by * by) - by * (cx * cx + cy * cy)) / D, uy = (bx * (cx * cx + cy * cy) - cx * (bx * bx + by * by)) / D, r = Math.hypot(ux, uy); if (r > R / 2) continue;
      if (N.every(([k, q]) => k === b || k === c || Math.hypot(q[0] - ax - ux, q[1] - ay - uy) > r - 1e-7)) tri.push({ a, b, c, m: [ax + ux, ay + uy], p: s[a], B, C }); } }
  const join = new Map(), part = new Map(), key = (x, y) => x < y ? x * n + y : y * n + x;
  for (const t of tri) for (const [u, v, P, Q] of [[t.a, t.b, t.p, t.B], [t.a, t.c, t.p, t.C]]) { join.set(key(u, v), [P, Q]); const k = key(u, v), l = part.get(k) ?? []; const m = near([(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], t.m); const base = l[0] ? near(l[0], m) : m; if (!l.some((q) => Math.hypot(q[0] - base[0], q[1] - base[1]) < 1e-6)) l.push(base); part.set(k, l); }
  return { joined: [...join.values()], parted: [...part.values()].filter((l) => l.length === 2) }; }
export function seeds(seed = 3, n = 96, relax = 8) { const r = rnd(seed); let s = []; while (s.length < n) { let b, bd = -1; for (let t = 0; t < 8; t++) { const p = [r() * W, r() * H], d = Math.min(1e9, ...s.map((q) => dist(p, q))); if (d > bd) { bd = d; b = p; } } s.push(b); }
  for (let t = 0; t < relax; t++) { const m = s.map(() => [0, 0, 0]); for (let y = 0.5; y < H; y++) for (let x = 0.5; x < W; x++) { let b = 0, d = 1e9; s.forEach((q, i) => { const e = dist(q, [x, y]); if (e < d) { d = e; b = i; } }); const q = near(s[b], [x, y]); m[b][0] += q[0]; m[b][1] += q[1]; m[b][2]++; } s = m.map((q) => [mod(q[0] / q[2], W), mod(q[1] / q[2], H)]); } return s; }
/** star pattern after Hankin on a honeycomb: two rays from the middle of each side, at one angle */
export function star(deg) { const out = [], t = deg * Math.PI / 180, r = A / 2; for (const c of lattice()) for (let k = 0; k < 6; k++) { const at = (k) => { const a = k * Math.PI / 3; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; };
  // the rays of two neighbouring sides meet on the line between them
  const P = at(k), Q = at(k + 1), m = (k + 0.5) * Math.PI / 3, half = Math.PI / 6, g = Math.PI / 2 - t, d = r * Math.sin(g) / Math.sin(Math.PI - g - half), M = [c[0] + d * Math.cos(m), c[1] + d * Math.sin(m)]; out.push([P, M], [M, Q]); } return out; }
/** honeycomb whose sides point inwards */
export function inward() { const nx = 10, ny = 7, a = W / nx / 2, b = H / ny, out = [], d = b * 0.24; for (let i = 0; i < nx * 2; i++) for (let j = 0; j < ny; j++) { const x = i * a, y = (j + (i % 2) / 2) * b, s = b / 4 + d / 2; out.push([[x, y - s], [x, y + s]], [[x, y + s], [x + a, y + b / 2 - s]], [[x, y - s], [x + a, y - b / 2 + s]]); } return out; }
export const squares = () => { const o = []; for (let i = 0; i < 12; i++) o.push([[i * A, 0], [i * A, H]]); for (let j = 0; j < 7; j++) o.push([[0, j * H / 7], [W, j * H / 7]]); return o; };
/** veins: points ask for a vein, the nearest end grows towards them. closed: every end goes on until it meets another vein */
export function veins(closed, seed = 5, step = 2, n = 420) { const r = rnd(seed), pts = []; for (let t = 0; t < 40000 && pts.length < n; t++) { const p = [r() * W, r() * H]; if (pts.every((q) => dist(p, q) > 5.2)) pts.push(p); }
  const nodes = [], par = []; for (let i = 0; i < 4; i++) { nodes.push([25 + 50 * i, 0]); par.push(-1); } let ask = pts, born = [0, 0, 0, 0];
  for (let t = 1; t < 400 && ask.length; t++) { const pull = new Map(); for (const p of ask) { let b = 0, d = 1e9; nodes.forEach((q, i) => { const e = dist(p, q); if (e < d) { d = e; b = i; } }); if (d < 40) { const q = near(nodes[b], p), l = Math.hypot(q[0] - nodes[b][0], q[1] - nodes[b][1]), v = pull.get(b) ?? [0, 0]; pull.set(b, [v[0] + (q[0] - nodes[b][0]) / l, v[1] + (q[1] - nodes[b][1]) / l]); } } if (!pull.size) break;
    for (const [b, v] of pull) { const l = Math.hypot(...v); if (l < 1e-3) continue; const p = [nodes[b][0] + v[0] / l * step, nodes[b][1] + v[1] / l * step]; if (nodes.some((q, i) => i !== b && dist(p, q) < step * 0.6)) continue; nodes.push(p); par.push(b); born.push(t); }
    ask = ask.filter((p) => nodes.every((q) => dist(p, q) > 3.4)); }
  const load = nodes.map(() => 0), kids = nodes.map(() => 0); par.forEach((p) => { if (p >= 0) kids[p]++; }); const out = []; for (let i = nodes.length - 1; i >= 0; i--) { if (!kids[i]) load[i] = 1; if (par[i] >= 0) load[par[i]] += load[i]; }
  nodes.forEach((p, i) => { if (par[i] >= 0) out.push([nodes[par[i]], p, load[i], born[i]]); });
  if (closed) nodes.forEach((p, i) => { if (kids[i] || par[i] < 0) return; const up = new Set(); let k = i; for (let t = 0; t < 7 && k >= 0; t++) { up.add(k); k = par[k]; } const g = [p[0] - nodes[par[i]][0], p[1] - nodes[par[i]][1]]; let b = -1, d = 1e9; nodes.forEach((q, j) => { if (up.has(j)) return; const e = near(p, q), x = e[0] - p[0], y = e[1] - p[1], l = Math.hypot(x, y); const c = (x * g[0] + y * g[1]) / l / Math.hypot(...g); const s = l * (2 - c); if (c > 0 && s < d) { d = s; b = j; } }); if (b >= 0) out.push([p, near(p, nodes[b]), 1, born[i] + 3]); });
  return out; }
/** two substances that react and spread (Gray-Scott). m: squares for each mm */
export function spots(F, K, m = 1, seed = 2, time = 9000) { const nx = W * m, ny = Math.round(H * m), r = rnd(seed), wave = Array.from({ length: 60 }, () => [Math.round((r() * 2 - 1) * 14), Math.round((r() * 2 - 1) * 8), r() * 6.283]); let u = new Float64Array(nx * ny), v = new Float64Array(nx * ny), u2 = u.slice(), v2 = v.slice();
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let s = 0; for (const [a, b, c] of wave) s += Math.cos(6.283185307 * (a * (i + 0.5) / nx + b * (j + 0.5) / ny) + c); const q = 1 / (1 + Math.exp(-(s / 5.5 - 0.6) * 4)); u[j * nx + i] = 1 - 0.5 * q; v[j * nx + i] = 0.3 * q; }
  const k = m * m, dt = Math.min(1, 1 / k), n = Math.round(time / dt); for (let t = 0; t < n; t++) { for (let j = 0; j < ny; j++) { const U = ((j + 1) % ny) * nx, D = ((j + ny - 1) % ny) * nx, J = j * nx; for (let i = 0; i < nx; i++) { const R = i + 1 === nx ? 0 : i + 1, L = i ? i - 1 : nx - 1, c = J + i, a = u[c], b = v[c], q = a * b * b; u2[c] = a + dt * (0.16 * k * (u[J + R] + u[J + L] + u[U + i] + u[D + i] - 4 * a) - q + F * (1 - a)); v2[c] = b + dt * (0.08 * k * (v[J + R] + v[J + L] + v[U + i] + v[D + i] - 4 * b) + q - (F + K) * b); } } [u, u2, v, v2] = [u2, u, v2, v]; } return { f: v, nx, ny }; }
/** reads a repeating field between its squares */
export const grow = ({ f, nx, ny }, mx, my) => { const o = new Float32Array(mx * my), g = (i, j) => f[mod(j, ny) * nx + mod(i, nx)]; const w = (t) => [(-t + 2 * t * t - t ** 3) / 2, (2 - 5 * t * t + 3 * t ** 3) / 2, (t + 4 * t * t - 3 * t ** 3) / 2, (t ** 3 - t * t) / 2]; for (let j = 0; j < my; j++) for (let i = 0; i < mx; i++) { const x = (i + 0.5) * nx / mx - 0.5, y = (j + 0.5) * ny / my - 0.5, a = Math.floor(x), b = Math.floor(y), p = w(x - a), q = w(y - b); let s = 0; for (let m = 0; m < 4; m++) for (let n = 0; n < 4; n++) s += p[m] * q[n] * g(a + m - 1, b + n - 1); o[j * mx + i] = s; } return o; };
export const tri = () => both(lattice().map(([x, y], i) => [x + 1e-7 * Math.sin(i * 7.3), y + 1e-7 * Math.cos(i * 3.1)]));
