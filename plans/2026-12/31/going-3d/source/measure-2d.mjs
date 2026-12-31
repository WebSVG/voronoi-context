// Times the 2D editor's own engine on typical designs, without the page: node measure-2d.mjs. Needs ../voronoi
import fs from 'node:fs'; const V = new URL('../../../../../../voronoi/', import.meta.url), D = await import(new URL('app/design.js', V)), E = await import(new URL('engine/index.js', V));
const cat = JSON.parse(fs.readFileSync(new URL('app/library/A01.json', V))), custom = (cat.design || cat).custom, first = { ...D.FIRST, pts: null };
const med = (f, n = 5) => { const t = []; for (let i = 0; i < n; i++) { const a = performance.now(); f(i); t.push(performance.now() - a); } return t.sort((a, b) => a - b)[n >> 1]; };
const SHAPES = { box: {}, library: { shape: 'custom', custom, w: 150, h: 150 } }, row = (n, p) => {
  let d; const place = med((i) => { d = D.edit(first, { ...p, seed: 10 + i }); }), shape = med(() => { D.work({ ...d }); }), move = med((i) => { const pts = d.pts.map((q) => [...q]); pts[0][0] += 0.001 * (i + 1); D.work(D.edit(d, { pts })); });
  let svg = ''; const text = med(() => { svg = D.work({ ...d }).cells.map((c) => c.paths.map((q) => E.toPath(q)).join('')).join(''); }); console.log(n.padEnd(38), `place ${place.toFixed(0)} ms`.padEnd(16), `shape ${shape.toFixed(0)} ms`.padEnd(15), `move one ${move.toFixed(0)} ms`.padEnd(18), `with text ${text.toFixed(0)} ms`, d.pts.length); };
for (const [s, p] of Object.entries(SHAPES)) for (const count of [60, 300, 1000]) row(`${s} ${count} cells`, { ...p, count });
row('box 1000, evenness 10', { count: 1000, even: 10 }); row('box 1000, relaxation 50', { count: 1000, relax: 50 }); row('library 300, follow', { ...SHAPES.library, count: 300, follow: true }); row('library 1000, follow', { ...SHAPES.library, count: 1000, follow: true });
for (const k of E.SKINS.map((x) => x.id)) row('library, pattern ' + k, { ...SHAPES.library, skin: k, count: E.skinOf(k).n });
