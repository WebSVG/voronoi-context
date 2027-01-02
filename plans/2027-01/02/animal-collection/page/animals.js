// Sketches of animals: a body as one smooth formula, seeds on it, and a net cut out between them. No dependencies.
// x is forward, y to the left, z up, all in mm. Both sides are the same, so the formula only knows y >= 0.
const ANIMALS = (() => {
  const { sqrt, abs, max, min, exp, log, cos, sin, PI, hypot } = Math, mix = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => min(b, max(a, x));
  // two distances with a soft joint of width k. The second derivative has no jump.
  const soft = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * h * k / 6; };
  const cone = (a, b, ra, rb) => { // a ball at each end and a cone between
    const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], l2 = bx * bx + by * by + bz * bz || 1e-9, rr = ra - rb, a2 = l2 - rr * rr, il = 1 / l2;
    return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2], t = px * bx + py * by + pz * bz, w = t - l2, qx = px * l2 - bx * t, qy = py * l2 - by * t, qz = pz * l2 - bz * t, x2 = qx * qx + qy * qy + qz * qz, y2 = t * t * l2, z2 = w * w * l2, k = Math.sign(rr) * rr * rr * x2;
      if (Math.sign(w) * a2 * z2 > k) return sqrt(x2 + z2) * il - rb; if (Math.sign(t) * a2 * y2 < k) return sqrt(x2 + y2) * il - ra; return (sqrt(x2 * a2 * il) + t * rr) * il - ra; };
  };
  const egg = (c, r, u = [1, 0, 0], v = [0, 1, 0]) => { // u and v are the first two axes
    const w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    return (x, y, z) => { const a = x - c[0], b = y - c[1], d = z - c[2], p = (a * u[0] + b * u[1] + d * u[2]) / r[0], q = (a * v[0] + b * v[1] + d * v[2]) / r[1], s = (a * w[0] + b * w[1] + d * w[2]) / r[2], k0 = sqrt(p * p + q * q + s * s), k1 = hypot(p / r[0], q / r[1], s / r[2]); return k1 < 1e-9 ? -min(...r) : k0 * (k0 - 1) / k1; };
  };
  // a line through points, each [x, y, z, radius]
  const line = (P, n = 5) => { const o = [], g = (i) => P[clamp(i, 0, P.length - 1)]; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < n; j++) { const t = j / n, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); o.push(b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } o.push(P[P.length - 1]);
    const s = o.slice(1).map((b, i) => cone(o[i], b, max(.3, o[i][3]), max(.3, b[3]))); return (x, y, z) => { let d = 1e9; for (const f of s) d = min(d, f(x, y, z)); return d; }; };
  const norm = (v) => { const l = hypot(...v) || 1; return v.map((c) => c / l); };

  // --- four legs: one list of numbers for all of them
  const Q = ['leg', 'legR', 'len', 'front', 'rear', 'neck', 'lean', 'head', 'nose', 'noseR', 'drop', 'earW', 'earH', 'earT', 'earOut', 'earUp', 'tail', 'tailR', 'tailUp', 'trunk', 'horn'];
  const FOUR = {
    elephant: [15, 8.5, 30, 22, 21, 4, 35, 17, 4, 8, .25, 15, 17, 2.6, 1.15, .1, 16, 2, -.7, 1, 0],
    giraffe: [34, 4.6, 26, 15, 12.5, 46, 72, 10, 11, 6, .3, 3, 6.5, 2.2, 1.15, .75, 18, 1.8, -.8, 0, 1],
    cat: [15, 4.6, 27, 12.5, 13, 5, 50, 14, 3.5, 6, .2, 6, 9, 2.8, .62, .95, 34, 3.2, .95, 0, 0],
    bear: [12, 8, 27, 19, 20, 4, 30, 16.5, 7, 7.5, .3, 5.5, 5.5, 3, .75, .85, 4, 4.5, .2, 0, 0],
    fox: [16, 4.2, 28, 12, 12.5, 6, 45, 13, 11, 4, .35, 6.5, 11, 2.6, .6, .95, 30, 8, .15, 0, 0],
    rabbit: [7, 5.5, 17, 12, 17, 4, 50, 13, 3.5, 6, .2, 4.5, 20, 3, .35, 1, 3, 6, .5, 0, 0],
  };
  const four = (v, s) => {
    const p = Object.fromEntries(Q.map((k, i) => [k, v[i]])), leg = p.leg * s.legs, F = p.front * s.round, R = p.rear * s.round, H = p.head * s.head, z = leg + max(F, R) * .8, X = p.len / 2, A = p.lean * PI / 180, parts = [];
    const add = (f, k, c, o = {}) => parts.push({ f, k: k * s.soft, box: c, ...o });
    add(cone([-X, 0, z + (R - F) * .1], [X, 0, z], R, F), 1, [[-X - R, 0, z - R], [X + F, F, z + F]]);
    for (const [x, r] of [[X * .92, F], [-X * 1.02, R]]) add(cone([x, r * .5, z - r * .2], [x, r * .58, p.legR * .35], p.legR * 1.2, p.legR), 9, [[x, 0, 0], [x + p.legR, r * .6 + p.legR, z]], { calm: 1 });
    const n0 = [X + F * .25, 0, z + F * .3], n1 = [n0[0] + cos(A) * (p.neck + H * .6), 0, n0[2] + sin(A) * (p.neck + H * .6)], h = [n1[0] + H * .12, 0, n1[2] + H * .12];
    add(cone(n0, n1, mix(F * .8, H * .7, .35), H * .62), 12, [n0, n1]);
    add(egg(h, [H, H * .96, H * .94]), 9, [[h[0] - H, 0, h[2] - H], [h[0] + H, H, h[2] + H]]);
    const d = norm([1, 0, -p.drop]), a = H * .35, tip = [h[0] + d[0] * (H * .55 + p.nose), 0, h[2] - H * .12 + d[2] * (H * .55 + p.nose)];
    add(cone([h[0] + a, 0, h[2] - H * .15], tip, p.noseR * s.head * 1.15, p.noseR * s.head * .85), 8, [tip.map((c) => c - p.noseR * 1.3), tip.map((c) => c + p.noseR * 1.3)]);
    if (p.trunk > .05) { const t = p.trunk, L = [[0, 0, 0, 6.6], [9, 0, -9, 5.4], [13, 0, -22, 4.4], [19, 0, -30, 3.7], [27, 0, -27, 3.3], [30, 0, -19, 3.2]].map((q) => [tip[0] - 3 + q[0] * t, 0, tip[2] + 1 + q[2] * t, q[3] * (.6 + .4 * t)]); add(line(L), 7, [[tip[0], 0, tip[2] - 36 * t], [tip[0] + 33 * t, 8, tip[2]]], { calm: 1 }); }
    const e = norm([-.18, sin(p.earOut), cos(p.earOut)]), E = [h[0] - H * .16, e[1] * (H * .8 + p.earW * .35) * (p.earOut > 1.1 ? 1.05 : 1), h[2] + H * p.earUp * .62 + p.earH * s.ears * (p.earUp > .5 ? .62 : .1)], up = norm([-.12, sin(p.earOut) * (p.earOut > 1.1 && p.earH > 12 ? .15 : .45), 1]);
    const ex = norm([1, p.earOut > 1 ? -.25 : .25, .12]), ey = norm([up[1] * ex[2] - up[2] * ex[1], up[2] * ex[0] - up[0] * ex[2], up[0] * ex[1] - up[1] * ex[0]]);
    add(egg(E, [p.earT, p.earW * s.ears, p.earH * s.ears], ex, ey), 4, [E.map((c) => c - max(p.earH, p.earW) * s.ears), E.map((c) => c + max(p.earH, p.earW) * s.ears)], { calm: 1 });
    if (p.horn > .05) { const q = [h[0] - H * .25, H * .36, h[2] + H * .75], t = [q[0] - 2, H * .42, q[2] + 7.5 * p.horn]; add(cone(q, t, 1.7, 2.5), 2, [q, [t[0] + 3, t[1] + 3, t[2] + 3]], { calm: 1 }); }
    const t0 = [-X - R * .72, 0, z + R * .35], T = p.tail, u = p.tailUp; add(line([[...t0, p.tailR * .9], [t0[0] - T * .4, 0, t0[2] + T * .22 * u - T * .04, p.tailR * 1.05], [t0[0] - T * (.62 - .12 * abs(u)), 0, t0[2] + T * .62 * u, p.tailR * 1.1], [t0[0] - T * (.72 - .35 * abs(u)), 0, t0[2] + T * .98 * u, p.tailR * .85]]), 5, [[t0[0] - T - 4, 0, max(0, t0[2] - T)], [t0[0], p.tailR, t0[2] + T + p.tailR]], { calm: 1 });
    return { parts, eye: [h, norm([.8, .56, .2])], face: [h, H], nose: [tip, p.noseR * s.head], back: z + F * .2, mid: [0, 0, z] };
  };

  // --- birds and swimmers: a body line, a head, and their own extras
  const body = (L, k = 1) => ({ f: line(L, 6), k, box: [[min(...L.map((p) => p[0] - p[3])), 0, min(...L.map((p) => p[2] - p[3]))], [max(...L.map((p) => p[0] + p[3])), max(...L.map((p) => p[3])), max(...L.map((p) => p[2] + p[3]))]] });
  const ball = (c, r, u, v) => ({ f: egg(c, r, u, v), box: [c.map((q) => q - max(...r)), c.map((q) => q + max(...r))] });
  const rod = (a, b, ra, rb) => ({ f: cone(a, b, ra, rb), box: [a.map((q, i) => min(q - ra, b[i] - rb)), a.map((q, i) => max(q + ra, b[i] + rb))] });
  const OTHER = {
    duck: (s) => { const r = s.round, H = 15.5 * s.head, h = [19, 0, 36 + 11 * r + H * .45]; return { parts: [{ ...body([[-40, 0, 39, 3.5], [-29, 0, 31, 10 * r], [-10, 0, 22, 20.5 * r], [9, 0, 21, 21 * r], [17, 0, 30, 14 * r]]), k: 1 }, { ...ball(h, [H, H * .96, H * .96]), k: 12 * s.soft }, { ...ball([h[0] + H * 1.06, 0, h[2] - H * .2], [9, 7.4, 2.9], norm([1, 0, .12])), k: 3.5 * s.soft, calm: 1, hot: 1 }, { ...ball([-10, 19 * r, 27], [17, 5, 10.5], norm([1, -.12, -.22])), k: 5 * s.soft }], eye: [h, norm([.72, .62, .3])], face: [h, H], mid: [-5, 0, 24], back: 30, wing: [[-10, 19 * r, 27], 17] }; },
    owl: (s) => { const r = s.round, H = 19 * s.head, h = [3, 0, 46 + H * .55]; return { parts: [{ ...body([[-4, 0, 14, 18 * r], [-2, 0, 30, 21 * r], [1, 0, 46, 18.5 * r]]), k: 1 }, { ...ball(h, [H * .94, H * 1.08, H * .9]), k: 12 * s.soft }, { ...rod([h[0], H * .62, h[2] + H * .55], [h[0] + 1, H * .88, h[2] + H * .55 + 11 * s.ears], 4.6, 1.5), k: 6 * s.soft, calm: 1 }, { ...rod([h[0] + H * .88, 0, h[2] - 1], [h[0] + H * 1.16, 0, h[2] - 7], 3, 1.2), k: 2, calm: 1, hot: 1 }, { ...ball([-4, 20 * r, 30], [13, 5, 19], norm([1, 0, .2])), k: 5 * s.soft }, { ...rod([9, 8, 1], [18, 9, 1], 4.4, 3.6), k: 4, calm: 1, hot: 1 }, { ...rod([-16, 0, 12], [-26, 0, 5], 8, 4), k: 7 * s.soft }], eye: [h, norm([.86, .5, .16])], big: 1, face: [h, H], mid: [-2, 0, 30], back: 46, wing: [[-4, 20 * r, 30], 17] }; },
    penguin: (s) => { const r = s.round, H = 15 * s.head, h = [4, 0, 54 + H * .5]; return { parts: [{ ...body([[-3, 0, 14, 17 * r], [-1, 0, 28, 20 * r], [2, 0, 44, 16 * r], [3, 0, 54, 12 * r]]), k: 1 }, { ...ball(h, [H, H * .98, H * .96]), k: 11 * s.soft }, { ...rod([h[0] + H * .8, 0, h[2] - 1.5], [h[0] + H * 1.55, 0, h[2] - 3.5], 3.6, 1.3), k: 3, calm: 1, hot: 1 }, { ...ball([-2, 21.5 * r, 31], [7.5, 2.9, 18], norm([1, 0, .18]), norm([0, 1, .3])), k: 4 * s.soft, calm: .6 }, { ...rod([7, 8.5, 1.2], [19, 11, 1.2], 5.4, 4), k: 4, calm: 1, hot: 1 }, { ...rod([-14, 0, 9], [-23, 0, 2], 6, 2.5), k: 6, calm: 1 }], eye: [h, norm([.78, .55, .3])], face: [h, H], mid: [0, 0, 30], back: 46 }; },
    turtle: (s) => { const r = s.round, H = 10.5 * s.head, h = [39, 0, 19 + H * .25]; return { parts: [{ ...ball([0, 0, 13], [33, 28, 21 * r]), k: 1, shell: 1 }, { ...ball([0, 0, 13], [37, 32, 5]), k: 5, shell: 1 }, { ...rod([24, 0, 13], [34, 0, 17], 8, 7), k: 5 }, { ...ball(h, [H * 1.12, H * .92, H * .9]), k: 6 * s.soft }, ...[[22, 24, 33, 42, 1], [-22, 22, -32, 34, .8]].map(([x, y, X, Y, q]) => ({ ...rod([x, y, 7], [X, Y, 3.4], 6.5 * q, 4.6 * q), k: 5, calm: 1 })), { ...rod([-32, 0, 9], [-43, 0, 4], 4, 1.5), k: 4, calm: 1 }, { ...ball([0, 0, 6], [31, 26, 7]), k: 3 }], eye: [h, norm([.7, .64, .3])], face: [h, H], mid: [0, 0, 10], back: 20, scutes: 1 }; },
    whale: (s) => { const r = s.round, H = 21 * r; return { parts: [{ ...body([[20, 0, 20, H], [4, 0, 20, 21.5 * r], [-20, 0, 21, 14 * r], [-38, 0, 30, 6.5 * r], [-46, 0, 41, 4]]), k: 1 }, { ...ball([-50, 9, 47], [7.5, 13, 2.8], norm([.8, -.35, -.5]), norm([-.35, .85, .1])), k: 5, calm: 1 }, { ...ball([10, 23 * r, 10], [7, 13, 2.6], norm([.85, .5, .1]), norm([-.45, .8, -.3])), k: 5, calm: 1 }], eye: [[20, 0, 20], norm([.62, .8, .02])], face: [[34, 0, 20], 12], mid: [0, 0, 20], back: 30, pleats: 1 }; },
    fish: (s) => { const r = s.round; return { parts: [{ ...ball([4, 0, 30], [29, 12 * r, 23 * r]), k: 1 }, { ...rod([-16, 0, 30], [-29, 0, 30], 8, 4.5), k: 9 }, { ...ball([-39, 0, 38], [7, 3, 15], norm([1, 0, .55])), k: 5, calm: 1 }, { ...ball([-39, 0, 22], [7, 3, 15], norm([1, 0, -.55])), k: 5, calm: 1 }, { ...ball([0, 0, 52 * r], [15, 2.6, 10], norm([1, 0, .25])), k: 5, calm: .7 }, { ...ball([1, 13.5 * r, 25], [9, 2.4, 5.5], norm([1, -.45, .25])), k: 3, calm: 1 }, { ...rod([0, 0, 3], [4, 0, 2], 8, 8), k: 8, calm: 1 }, { ...rod([31, 0, 28], [34, 0, 28], 5, 4.4), k: 4, calm: 1, hot: 1 }], eye: [[20, 0, 32], norm([.22, .95, .22])], face: [[24, 0, 32], 11], mid: [0, 0, 30], back: 40, scales: 1 }; },
  };
  const STYLE = { head: 1, round: 1, legs: 1, soft: 1, ears: 1 };
  const shape = (id, style) => { const s = { ...STYLE, ...style }; return Array.isArray(id) ? four(id, s) : FOUR[id] ? four(FOUR[id], s) : OTHER[id](s); };

  // --- the formula, its surface and its triangles
  const formula = (A, bead) => { const P = A.parts, f0 = (x, y, z) => { y = abs(y); let d = P[0].f(x, y, z); for (let i = 1; i < P.length; i++) d = soft(d, P[i].f(x, y, z), P[i].k); return d; };
    const [c, u] = A.eye; let t = 0; for (let i = 0; i < 40; i++) t -= f0(c[0] + u[0] * t, c[1] + u[1] * t, c[2] + u[2] * t) * .9; const e = c.map((q, i) => q + u[i] * t), R = bead * (A.big ? 1.7 : 1); A.at = e; A.bead = R;
    A.body = f0; // the eye is a ball of its own, set into the body
    return (x, y, z) => -soft(-f0(x, y, z), z, 3.2); };
  const grad = (f, x, y, z, e = .02) => { const g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)], l = hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l, l / (2 * e)]; };
  const mesh = (A, f, n) => { // surface nets, then each point moves onto the formula
    const lo = [1e9, 0, 0], hi = [-1e9, 0, 0]; for (const p of A.parts) for (const b of p.box) for (let k = 0; k < 3; k++) { lo[k] = min(lo[k], b[k]); hi[k] = max(hi[k], b[k]); } lo[0] -= 5; hi[0] += 5; hi[1] += 5; lo[1] = -hi[1]; lo[2] = -1; hi[2] += 5;
    const h = max(...hi.map((c, k) => c - lo[k])) / n, N = hi.map((c, k) => Math.ceil((c - lo[k]) / h / 4) * 4 + 1), [a, b, c] = N, V = new Float32Array(a * b * c), B = 4, r = h * B * .87 * 1.5 + 2; lo[1] = -(b - 1) * h / 2;
    for (let k = 0; k < c; k += B) for (let j = 0; j < b; j += B) for (let i = 0; i < a; i += B) { const d = f(lo[0] + (i + 1.5) * h, lo[1] + (j + 1.5) * h, lo[2] + (k + 1.5) * h), far = abs(d) > r; for (let w = k; w < min(c, k + B); w++) for (let v = j; v < min(b, j + B); v++) for (let u = i; u < min(a, i + B); u++) V[u + a * (v + b * w)] = far ? d : f(lo[0] + u * h, lo[1] + v * h, lo[2] + w * h); }
    const id = new Int32Array(a * b * c).fill(-1), P = [], T = [], C = [0, 1, a, a + 1, a * b, a * b + 1, a * b + a, a * b + a + 1], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (let k = 0; k < c - 1; k++) for (let j = 0; j < b - 1; j++) for (let i = 0; i < a - 1; i++) { const o = i + a * (j + b * k); let m = 0; for (let q = 0; q < 8; q++) if (V[o + C[q]] < 0) m |= 1 << q; if (!m || m === 255) continue; let x = 0, y = 0, z = 0, s = 0; for (const [p, q] of E) if (((m >> p) ^ (m >> q)) & 1) { const A1 = V[o + C[p]], t = A1 / (A1 - V[o + C[q]]); x += mix(p & 1, q & 1, t); y += mix(p >> 1 & 1, q >> 1 & 1, t); z += mix(p >> 2, q >> 2, t); s++; } id[o] = P.length; P.push([lo[0] + (i + x / s) * h, lo[1] + (j + y / s) * h, lo[2] + (k + z / s) * h]); }
    const quad = (p, q, r, s, flip) => { if (flip) T.push([p, q, r], [p, r, s]); else T.push([p, r, q], [p, s, r]); };
    for (let k = 1; k < c - 1; k++) for (let j = 1; j < b - 1; j++) for (let i = 1; i < a - 1; i++) { const o = i + a * (j + b * k), s = V[o] < 0; if (s !== V[o + 1] < 0) quad(id[o - a - a * b], id[o - a * b], id[o], id[o - a], s); if (s !== V[o + a] < 0) quad(id[o - 1 - a * b], id[o - 1], id[o], id[o - a * b], s); if (s !== V[o + a * b] < 0) quad(id[o - 1 - a], id[o - a], id[o], id[o - 1], s); }
    const nor = P.map((p) => { let g; for (let i = 0; i < 2; i++) { g = grad(f, ...p); const d = clamp(f(...p) / max(.3, g[3]), -h, h); for (let k = 0; k < 3; k++) p[k] -= g[k] * d; } g = grad(f, ...p, .15); return [g[0], g[1], g[2]]; });
    return { P, T, nor, h }; };

  // --- seeds
  const chance = (n) => () => { n = (n + 0x6D2B79F5) | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const seeds = (A, f, M, { cell = 11, seed = 3, follow = true }) => {
    const rnd = chance(seed), hit = (c, u) => { const d = norm(u); let t = 0; for (let i = 0; i < 40; i++) t -= A.body(c[0] + d[0] * t, c[1] + d[1] * t, c[2] + d[2] * t) * .85; return c.map((q, i) => q + d[i] * t); };
    const area = new Float32Array(M.P.length); for (const [a, b, c] of M.T) { const p = M.P[a], q = M.P[b], r = M.P[c], u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]], s = hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 6; area[a] += s; area[b] += s; area[c] += s; }
    const size = (p) => { if (!follow) return cell; const d = hypot(p[0] - A.face[0][0], p[1], p[2] - A.face[0][2]) / A.face[1]; let s = mix(.78, 1.12, clamp((d - .9) / 1.6)); if (A.shellless) s = 1; s *= mix(.72, 1, clamp(p[2] / 16)); return cell * s; };
    const fix = []; if (follow) { const e = A.at; // a ring of cells around the eye
      const u = A.eye[1], a = norm([-u[1], u[0], 0]), b = [u[1] * a[2] - u[2] * a[1], u[2] * a[0] - u[0] * a[2], u[0] * a[1] - u[1] * a[0]], R = A.bead * (A.big ? 2.5 : 3); fix.push([...e]); const m = A.big ? 9 : 7; for (let i = 0; i < m; i++) { const w = i / m * 2 * PI, p = e.map((c, k) => c + R * (cos(w) * a[k] + sin(w) * b[k]) - u[k] * 1); if (p[1] > 1.6) fix.push(p); }
      if (A.scutes) { const c = [0, 0, 6]; for (let i = 0; i < 5; i++) fix.push(hit(c, [(i - 2) * .62, 0, 1 - abs(i - 2) * .1])); for (let i = 0; i < 4; i++) fix.push(hit(c, [(i - 1.5) * .62, .78, .62])); for (let i = 0; i < 11; i++) { const w = PI * (i + .5) / 11; fix.push(hit([0, 0, 11], [cos(w) * 1.05, sin(w), .1])); } }
      if (A.scales) for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) { const x = 9 - i * 7.2, z = 30 + (j - 3 + (i & 1 ? .5 : 0)) * 7.4; if (A.body(x, 0, z) < -2) fix.push(hit([x, 0, z], [0, 1, 0])); }
      if (A.wing) { const [c, L] = A.wing, up = A.big; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const x = (j + (i & 1) * .5 - 1.6) * 8.2, z = (i - 1) * 6.6, p = up ? [c[0] - z * 1.15, 0, c[2] + x * .95] : [c[0] + x * .95, 0, c[2] + z - x * .2]; if (A.body(...p) < -2) fix.push(hit(p, [0, 1, 0])); } }
      if (A.pleats) for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) fix.push(hit([26 - i * 11, 0, 20], [(i === 0 ? .35 : 0) + (j & 1 ? .12 : 0), cos(.25 - j * .4), sin(.25 - j * .4) - .1])); }
    const pts = [], w = []; let want = 0; M.P.forEach((p, i) => { if (p[2] < .3 || (follow && p[1] < 0)) return; const s = size(p); pts.push(p); w.push(area[i] / s ** 4); want += area[i] / (s * s); });
    const near = (p) => fix.some((q) => hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < size(p) * (A.scutes && p[2] > 8 && abs(p[0]) < 33 ? 2 : .8)); let S = [], n = Math.round(want / .95), cum = [], t = 0; w.forEach((v) => cum.push(t += v)); const pick = () => { const v = rnd() * t; let a = 0, b = cum.length - 1; while (a < b) { const m = a + b >> 1; cum[m] < v ? a = m + 1 : b = m; } return pts[a]; };
    for (let i = 0, k = 0; k < n && i < n * 6; i++) { const p = pick(); if (near(p)) { if (rnd() < .5) k++; continue; } S.push([...p]); k++; }
    if (follow) { const g = new Map(), cellOf = (p) => Math.floor(p[0] / 16) + 64 * Math.floor(p[1] / 16) + 4096 * Math.floor(p[2] / 16);
      for (let round = 0; round < 9; round++) { const all = S.concat(fix), sum = all.map(() => [0, 0, 0, 0]); g.clear(); all.forEach((s, i) => { const k = cellOf(s); (g.get(k) || g.set(k, []).get(k)).push(i); });
        pts.forEach((p, i) => { let b = -1, d = 1e9; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) for (const j of g.get(cellOf([p[0] + x * 16, p[1] + y * 16, p[2] + z * 16])) || []) { const s = all[j], q = (p[0] - s[0]) ** 2 + (p[1] - s[1]) ** 2 + (p[2] - s[2]) ** 2; if (q < d) { d = q; b = j; } } if (b >= 0) { const s = sum[b]; s[0] += p[0] * w[i]; s[1] += p[1] * w[i]; s[2] += p[2] * w[i]; s[3] += w[i]; } });
        S = S.filter((s, i) => sum[i][3] > 0).map((s, i) => s); let j = 0; all.slice(0, sum.length - fix.length).forEach((_, i) => { const q = sum[i]; if (q[3] > 0) { const p = [q[0] / q[3], q[1] / q[3], q[2] / q[3]]; const g1 = grad(A.body, ...p), d = A.body(...p); S[j++] = p.map((c, k) => c - g1[k] * d); } }); } }
    S = S.concat(fix); return follow ? S.flatMap((p) => p[1] < 1.2 ? [[p[0], 0, p[2]]] : [p, [p[0], -p[1], p[2]]]) : S; };

  // --- the net: everything but the openings, with an inner side and the walls between
  const build = (id, { style, cell = 11, bar = 2, wall = 2, seed = 3, follow = true, net = true, res = 64, bead = 2.4 } = {}) => {
    const A = shape(id, style), f = formula(A, bead), M = mesh(A, f, res), { P, T, nor } = M, out = { pos: [], nor: [], kind: [] };
    const near = (p) => { let b = 0, d = 1e9; A.parts.forEach((q, i) => { const v = q.f(p[0], abs(p[1]), p[2]); if (v < d) { d = v; b = i; } }); return A.parts[b]; };
    const info = P.map((p) => { const a = near(p), e = hypot(p[0] - A.at[0], abs(p[1]) - A.at[1], p[2] - A.at[2]), eye = false; let c = 0; for (const q of A.parts) if (q.calm) { const d = q.f(p[0], abs(p[1]), p[2]); c = max(c, q.calm * clamp((2.5 - d) / 3.5)); } { const q = A.face[0], r = A.face[1] * (A.pleats || A.scales ? 1.25 : 1.12); c = max(c, clamp((r - hypot(p[0] - q[0], p[1], p[2] - q[2])) / 2)); } if (A.nose) c = max(c, clamp((A.nose[1] * 1.9 - hypot(p[0] - A.nose[0][0], p[1], p[2] - A.nose[0][2])) / 2)); c = max(c, clamp((A.bead * 1.75 - e) / 1.2), clamp((4.5 - p[2]) / 2.5)); return { c, kind: eye ? 2 : a.hot ? 1 : 0 }; });
    const occ = P.map((p, i) => { let o = 0; for (const h of [3, 8, 15]) o += clamp(f(p[0] + nor[i][0] * h, p[1] + nor[i][1] * h, p[2] + nor[i][2] * h) / h); return clamp(.25 + .75 * o / 3) * mix(.72, 1, clamp(p[2] / 14)); });
    const S = net ? seeds(A, f, M, { cell, seed, follow }) : [], own = new Int32Array(P.length).fill(-1), cache = new Map();
    const nb = S.map((s) => S.map((q, j) => [hypot(s[0] - q[0], s[1] - q[1], s[2] - q[2]), j]).filter((q) => q[0] > .01 && q[0] < cell * 4.5).sort((a, b) => a[0] - b[0]).slice(0, 18).map((q) => [q[1], q[0]]));
    const g = (i, v) => { const key = i * 1e6 + v; let r = cache.get(key); if (r !== undefined) return r; const p = P[v], s = S[i], di = (p[0] - s[0]) ** 2 + (p[1] - s[1]) ** 2 + (p[2] - s[2]) ** 2; r = 1e9; for (const [j, l] of nb[i]) { const q = S[j], d = ((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2 - di) / (2 * l); r = r > 1e8 ? d : soft(r, d, cell * .42); } r -= bar / 2 + info[v].c * 14; cache.set(key, r); return r; };
    if (net) P.forEach((p, v) => { let d = 1e9; for (let i = 0; i < S.length; i++) { const s = S[i], q = (p[0] - s[0]) ** 2 + (p[1] - s[1]) ** 2 + (p[2] - s[2]) ** 2; if (q < d) { d = q; own[v] = i; } } });
    const put = (p, n, k, o) => { out.pos.push(...p); out.nor.push(...n); out.kind.push(k, o); }, cm = .0;
    const top = new Float32Array(S.length).fill(-9); own.forEach((i, v) => { if (i >= 0) top[i] = max(top[i], g(i, v)); }); // too small to print well: stays closed
    let holes = new Set();
    const at = (v) => ({ p: P[v], n: nor[v], k: info[v].kind, o: occ[v], v }), lerp = (a, b, t) => ({ p: a.p.map((c, i) => mix(c, b.p[i], t)), n: norm(a.n.map((c, i) => mix(c, b.n[i], t))), k: a.k, o: mix(a.o, b.o, t) }), inn = (q) => q.p.map((c, i) => i === 2 ? max(.0, c - q.n[i] * wall) : c - q.n[i] * wall);
    for (const t of T) { const c = [...new Set(t.map((v) => own[v]))].filter((i) => i >= 0 && top[i] > 1.2 && t.some((v) => own[v] === i && g(i, v) > 0)); let poly = t.map(at).map((q) => ({ ...q, w: c.map((i) => g(i, q.v)) }));
      for (let m = 0; m < c.length && poly.length > 2; m++) { holes.add(c[m]); const o = [], cut = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], x = a.w[m], y = b.w[m]; if (x <= 0) o.push(a); if (x <= 0 !== y <= 0) { const s = x / (x - y), q = { ...lerp(a, b, s), w: a.w.map((z, k) => mix(z, b.w[k], s)) }; o.push(q); cut.push([q, x <= 0]); } }
        if (cut.length === 2) { const [a, b] = cut[0][1] ? [cut[0][0], cut[1][0]] : [cut[1][0], cut[0][0]], ai = inn(a), bi = inn(b), e = b.p.map((z, i) => z - a.p[i]), n = norm([e[1] * a.n[2] - e[2] * a.n[1], e[2] * a.n[0] - e[0] * a.n[2], e[0] * a.n[1] - e[1] * a.n[0]]).map((z) => z); const o1 = a.o * .8, o2 = a.o * .42; for (const [p, oo] of [[a.p, o1], [bi, o2], [b.p, o1], [a.p, o1], [ai, o2], [bi, o2]]) put(p, n, 0, oo); }
        poly = o; }
      for (let i = 1; i + 1 < poly.length; i++) { const q = [poly[0], poly[i], poly[i + 1]]; for (const a of q) put(a.p, a.n, max(...q.map((z) => z.k)) === 2 && min(...q.map((z) => z.k)) < 2 ? 0 : a.k, a.o); if (net) for (const a of [q[0], q[2], q[1]]) put(inn(a), a.n.map((z) => -z), 3, a.o * .4); } }
    for (const y of [1, -1]) { const u = A.eye[1], R = A.bead, c = A.at.map((q, i) => q - u[i] * R * .3), n = 16, q = (i, j) => { const a = i / n * PI, b = j / n * 2 * PI; return [sin(a) * cos(b), sin(a) * sin(b), cos(a)]; }; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (const [a, b] of [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]]) { const d = q(a, b); put([c[0] + d[0] * R, y * c[1] + d[1] * R, c[2] + d[2] * R], d, 2, 1); } }
    const box = [[1e9, 1e9, 1e9], [-1e9, -1e9, -1e9]]; for (const p of P) for (let k = 0; k < 3; k++) { box[0][k] = min(box[0][k], p[k]); box[1][k] = max(box[1][k], p[k]); }
    return { pos: new Float32Array(out.pos), nor: new Float32Array(out.nor), kind: new Float32Array(out.kind), box, holes: holes.size, seeds: S.length, body: A.body, parts: A.parts.length };
  };
  return { build, shape, formula, FOUR, OTHER, Q, grad };
})();
if (typeof module !== 'undefined') module.exports = ANIMALS;
