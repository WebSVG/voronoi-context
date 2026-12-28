// node --no-warnings build.mjs [names]: makes every design with the engine and checks it.
// Without names it writes the data of the page to ../page and the whole page, with pictures, to .cache/library-page. A contact sheet always goes to .cache/sheet.html.
import { writeFileSync, mkdirSync, cpSync, rmSync, readFileSync } from 'node:fs';
import TEXTS from './texts.mjs';
import { GROUPS } from './texts.mjs';
import D from './shapes.mjs';
import { check, work, colour, frameColour, toLink } from '../../../../../../voronoi/app/design.js';
import { ringPath, toPath, regionArea, area } from '../../../../../../voronoi/engine/index.js';
const only = process.argv.slice(2); if (!only.length) rmSync(new URL('../../../../../.cache/library-page/pics/', import.meta.url), { recursive: true, force: true });
const out = {}, cards = [];
for (const k of Object.keys(D)) {
  if (only.length && !only.includes(k)) continue;
  const info = TEXTS.find((t) => t.key === k); if (!info) throw new Error('no text for ' + k); if (info.dropped) continue;
  for (const old of info.first ? [true, false] : [false]) {
  const t0 = performance.now(), raw = !old && info.first ? JSON.parse(readFileSync(new URL(`../second/${k}.json`, import.meta.url))) : D[k](), d = check(raw), id = info.ref + (old ? '-1' : ''); if (!d) { console.log(k, 'REFUSED'); continue; }
  const w = work(d), ms = Math.round(performance.now() - t0), outer = w.region.filter((r) => area(r) > 0).length;
  console.log(k.padEnd(12), `${d.w}x${d.h}`, 'centres', d.pts.length, 'cells', w.cells.length, 'parts', outer, 'link', toLink(d)?.length ?? 'too long', ms + 'ms');
  out[id] = raw;
  const f = `<path fill="${frameColour(d)}" fill-rule="evenodd" d="${w.region.map((r) => ringPath(r)).join('')}"/>`, c = w.cells.map((c) => `<path fill="${colour(d)(c.i)}" fill-rule="evenodd" d="${c.paths.map((p) => toPath(p)).join('')}"/>`).join('');
  if (!only.length) { mkdirSync(new URL('../../../../../.cache/library-page/pics/', import.meta.url), { recursive: true }); writeFileSync(new URL(`../../../../../.cache/library-page/pics/${id}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${d.w + 2} ${d.h + 2}">${f}${c}</svg>`.replace(/\d+\.\d+/g, (v) => String(+(+v).toFixed(d.w < 100 ? 2 : 1)))); }
  Object.assign(info, { w: Math.round(d.w), h: Math.round(d.h), cells: w.cells.length });
  cards.push(`<div><svg viewBox="-2 -2 ${d.w + 4} ${d.h + 4}">${f}${c}</svg><b>${id} ${k}</b></div>`);
  }
}
if (!only.length) {
  const kept = TEXTS.filter((t) => !t.dropped); if (kept.some((t) => !out[t.ref])) throw new Error('texts and shapes differ');
  const page = new URL('../page/', import.meta.url), code = new URL('../../../../../../voronoi/', import.meta.url);
  writeFileSync(new URL('designs.json', page), '{\n' + Object.keys(out).map((id) => `${JSON.stringify(id)}:${JSON.stringify(out[id])}`).join(',\n') + '\n}\n');
  writeFileSync(new URL('list.js', page), `// Made by source/build.mjs\nexport const GROUPS = ${JSON.stringify(GROUPS)};\nexport const LIST = [\n${kept.map((t) => JSON.stringify(t)).join(',\n')}\n];\n`);
  // the page draws with the engine of the editor; the copy is only needed for publishing
  const pub = new URL('../../../../../.cache/library-page/', import.meta.url); cpSync(page, pub, { recursive: true });
  for (const f of ['geometry', 'voronoi', 'seeds', 'outlines', 'corners', 'pattern', 'export', 'svg-import', 'index']) cpSync(new URL(`engine/${f}.js`, code), new URL(`engine/${f}.js`, pub));
  cpSync(new URL('app/design.js', code), new URL('app/design.js', pub));
}
const cache = new URL('../../../../../.cache/', import.meta.url); mkdirSync(cache, { recursive: true });
writeFileSync(new URL('sheet.html', cache), `<!DOCTYPE html><meta charset="utf-8"><style>body{margin:8px;background:#fff;font:14px sans-serif;display:grid;grid-template-columns:repeat(6,1fr);gap:14px}svg{width:100%;height:250px;display:block}div{text-align:center}</style>${cards.join('')}`);
