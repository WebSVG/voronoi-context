// Area of film per bubble of volume 1 between two plates, for 1 to 4 ordered layers. Flat films, so up to about 0.1 % too much
import { writeFileSync } from 'node:fs';
import { cell, area, body, layers } from './cells.mjs';
const film = (n, H) => {
  const w = Math.sqrt(n / H), at = (out) => { const { seeds, size } = layers(n, H, w, out); let f = 0, v = []; for (let k = 0; k < n; k++) { const i = k * 16 + 5, c = cell(seeds, i, size, H); v.push(body(c, seeds[i]).v); for (const s of c) if (s.n >= 0) f += area(s.p) / 2; } return { f: f / n, v, faces: null }; };
  if (n === 1) return { ...at(0), w };
  // equal volumes of the outer and the inner layers; with two layers any plane is fine, so a Kelvin-like spacing
  let a = 0.02 * H / n, b = 0.98 * H / n; if (n === 2) { let best = { f: 9e9 }; for (let t = 0.3; t < 0.8; t += 0.01) { const r = at(H / 2 * t); if (r.f < best.f) best = { ...r, out: H / 2 * t }; } return { ...best, w }; }
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (at(m).v[0] < 1) a = m; else b = m; }
  return { ...at(a), out: a, w };
};
const rows = []; for (let H = 0.6; H <= 4.2; H += 0.05) rows.push([H, ...[1, 2, 3, 4].map((n) => film(n, H).f)]);
for (const r of rows.filter((_, i) => i % 6 === 0)) console.log(r.map((x) => x.toFixed(3)).join('  '));
const at = [];
for (const n of [1, 2, 3]) { let a = 0.6, b = 4.2; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (film(n, m).f < film(n + 1, m).f) a = m; else b = m; } const p = film(n, a), q = film(n + 1, a); at.push(+a.toFixed(2)); console.log(`${n} to ${n + 1} layers: gap ${a.toFixed(2)} bubbles; ${(a / p.w).toFixed(2)} cell widths of the net before, ${(a / q.w).toFixed(2)} of the net after. volumes`, q.v.map((x) => x.toFixed(3)).join(' '), 'seed plane', q.out?.toFixed(3)); }
// for the page: where the seeds of the outer layers are, by gap
const table = []; for (let H = 0.7; H <= 3.21; H += 0.1) table.push([+H.toFixed(1), +film(2, H).out.toFixed(3), +film(3, Math.max(H, 1.5)).out.toFixed(3)]);
writeFileSync('../data/gap.json', JSON.stringify({ film: rows.map((r) => r.map((x) => +x.toFixed(3))), turns: at, seeds: table }) + '\n');
