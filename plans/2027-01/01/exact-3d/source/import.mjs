// Can a filter tell scan noise from bumps somebody wanted? A flat piece with rows of bumps 0.3 mm high and of four widths, plus
// noise. Smoothing until the noise is down to a fifth: how much of each bump is left? node import.mjs
import { random } from '../../../../../../voronoi/engine/index.js';
const h = 0.2, N = 400, rnd = random(7), gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd()), widths = [0.6, 1.2, 2.4, 4.8], noise = 0.06;
const bump = (x, y) => { const row = Math.min(3, Math.floor(y / (N * h / 4))), w = widths[row], c = 8, q = Math.hypot((x % c) - c / 2, ((y % (N * h / 4)) % c) - c / 2) / (w / 2); return q < 1 ? 0.3 * (0.5 + 0.5 * Math.cos(Math.PI * q)) : 0; };
let clean = new Float64Array(N * N), a = new Float64Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { clean[y * N + x] = bump(x * h, y * h); a[y * N + x] = noise * gauss(); }
const smooth = (v, s) => { const r = Math.ceil(3 * s), k = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-((i - r) ** 2) / 2 / s / s)), t = k.reduce((p, q) => p + q), pass = (v, dx, dy) => v.map((_, i) => { const x = i % N, y = i / N | 0; let o = 0; for (let j = -r; j <= r; j++) o += k[j + r] * v[((y + dy * j + N) % N) * N + (x + dx * j + N) % N]; return o / t; }); return pass(pass(v, 1, 0), 0, 1); };
const rms = (v) => Math.sqrt(v.reduce((s, q) => s + q * q, 0) / v.length); let s = 0.2; while (rms(smooth(a, s)) > noise / 5) s += 0.1;
const left = smooth(clean, s), top = widths.map((_, r) => { let m = 0; for (let y = r * 100; y < r * 100 + 100; y++) for (let x = 0; x < N; x++) m = Math.max(m, left[y * N + x]); return m; });
console.log(`noise ${noise} mm down to ${(noise / 5).toFixed(3)} mm with a blur of ${(s * h).toFixed(2)} mm`); widths.forEach((w, i) => console.log(`bump ${w} mm wide, 0.3 mm high: ${(top[i] / 0.3 * 100).toFixed(0)} % of its height is left`));
