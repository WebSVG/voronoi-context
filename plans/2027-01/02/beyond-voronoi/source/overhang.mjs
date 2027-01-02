// How much of a shape hangs over, and how many places start in the air.
// node overhang.mjs <folder with occt-wasm> <files.step>. AXES=1 tries six ways up.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [dir, ...files] = process.argv.slice(2), { OcctKernel } = await import(pathToFileURL(path.resolve(dir, 'node_modules/occt-wasm/dist/index.js')).href), k = await OcctKernel.init();
for (const f of files) {
  const m = k.tessellate(k.importStep(fs.readFileSync(f, 'utf8')), { linearDeflection: 0.05, angularDeflection: 0.35 }), id = new Map(), V = [], of = [];
  for (let i = 0; i < m.positions.length; i += 3) { const p = [m.positions[i], m.positions[i + 1], m.positions[i + 2]], key = p.map((v) => Math.round(v * 500)).join(); if (!id.has(key)) { id.set(key, V.length); V.push(p); } of.push(id.get(key)); }
  const T = []; for (let i = 0; i < m.indices.length; i += 3) { const t = [0, 1, 2].map((j) => of[m.indices[i + j]]); if (new Set(t).size === 3) T.push(t); }
  const near = V.map(() => new Set()); for (const t of T) for (const a of t) for (const b of t) if (a !== b) near[a].add(b);
  let vol = 0; const nrm = T.map(([a, b, c]) => { const [A, B, C] = [V[a], V[b], V[c]], u = B.map((v, i) => v - A[i]), w = C.map((v, i) => v - A[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; vol += (A[0] * n[0] + A[1] * n[1] + A[2] * n[2]) / 6; return n; }), sg = Math.sign(vol);
  const size = [0, 1, 2].map((i) => { let a = 1e9, b = -1e9; for (const p of V) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); } return (b - a).toFixed(0); });
  for (const [ax, s] of process.env.AXES ? [[2, 1], [2, -1], [0, 1], [0, -1], [1, 1], [1, -1]] : [[2, 1]]) {
    const z = V.map((p) => p[ax] * s); let lo = 1e9; for (const v of z) lo = Math.min(lo, v);
    let all = 0, over = 0, flat = 0, bed = 0; T.forEach((t, i) => { const a = Math.hypot(...nrm[i]) / 2, c = nrm[i][ax] * s * sg / (2 * a || 1); all += a; if (Math.max(...t.map((q) => z[q])) < lo + 0.3) { if (c < -0.99) bed += a; return; } if (c < -0.7072) over += a; if (c < -0.94) flat += a; });
    // lowest places: connected flat groups with nothing lower beside them, where plastic is above (normal points down)
    const down = new Float64Array(V.length); T.forEach((t, i) => { for (const q of t) down[q] += nrm[i][ax] * s * sg; });
    const seen = new Uint8Array(V.length); let air = 0; for (let i = 0; i < V.length; i++) { if (seen[i]) continue; const g = [i]; seen[i] = 1; let low = true, d = 0; for (let j = 0; j < g.length; j++) { d += down[g[j]]; for (const q of near[g[j]]) { if (z[q] < z[g[j]] - 0.002) low = false; else if (!seen[q] && Math.abs(z[q] - z[g[j]]) <= 0.002) { seen[q] = 1; g.push(q); } } } if (low && d < 0 && z[i] > lo + 0.3) air++; }
    console.log(path.basename(f, '.step').padEnd(18), 'up', (s > 0 ? '+' : '-') + 'xyz'[ax], 'size', size.join('x'), 'over45', (100 * over / all).toFixed(1) + '%', 'over20fromflat', (100 * flat / all).toFixed(1) + '%', 'starts in air', air, 'bed mm2', bed.toFixed(0), 'vol', Math.abs(vol).toFixed(0));
  }
}
