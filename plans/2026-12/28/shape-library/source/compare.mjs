// node --no-warnings compare.mjs [names]: first and second version side by side in .cache/compare-<first name>.html, with the figures
import { writeFileSync } from 'node:fs';
import D from './shapes.mjs';
import N from './second.mjs';
import { square } from './follow.mjs';
import { check, work, region, colour, frameColour } from '../../../../../../voronoi/app/design.js';
import { ringPath, toPath } from '../../../../../../voronoi/engine/index.js';
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(N); let h = '';
for (const k of names) {
  const a = check(D[k]()), t = performance.now(), b = check(N[k]()), ms = Math.round(performance.now() - t);
  console.log(k.padEnd(10), a.pts.length, square(a, region(a)).toFixed(1) + '°', '->', b.pts.length, square(b, region(b)).toFixed(1) + '°', ms + 'ms');
  for (const d of [a, b]) { const w = work(d); h += `<div><svg viewBox="-2 -2 ${d.w + 4} ${d.h + 4}"><path fill="${frameColour(d)}" fill-rule="evenodd" d="${w.region.map((r) => ringPath(r)).join('')}"/>${w.cells.map((c) => `<path fill="${colour(d)(c.i)}" fill-rule="evenodd" d="${c.paths.map((p) => toPath(p)).join('')}"/>`).join('')}</svg>${k}</div>`; }
}
writeFileSync(new URL(`../../../../../.cache/compare-${names[0]}.html`, import.meta.url), `<!DOCTYPE html><meta charset="utf-8"><style>body{margin:8px;font:14px sans-serif;background:#eef0ea;display:grid;grid-template-columns:repeat(6,1fr);gap:10px}svg{width:100%;height:270px;display:block}</style>${h}`);
