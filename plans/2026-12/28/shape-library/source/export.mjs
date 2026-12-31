// node --no-warnings export.mjs: writes the library of the editor to ../voronoi/app/library: one design and one small picture for each entry, and the list with the texts.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import TEXTS, { GROUPS } from './texts.mjs';
import { check, work, colour, frameColour } from '../../../../../../voronoi/app/design.js';
import { toPoints, area } from '../../../../../../voronoi/engine/index.js';
const out = new URL('../../../../../../voronoi/app/library/', import.meta.url), J = JSON.parse(readFileSync(new URL('../page/designs.json', import.meta.url))); mkdirSync(out, { recursive: true });
const BOTH = { A02: 'fine tips', A04: 'feathers', H01: 'fine top', H03: 'ribs', H05: 'craters', H08: 'rose window' }; // the owner wants both versions of these
// the page for choosing spoke to the owner, the editor speaks to everybody
const STORY = {
  A01: 'A wing already looks like cells between veins, so nobody has to explain the pattern.',
  A05: 'The outline of a sitting cat is known at once, even from behind.',
  A06: 'The antlers make the outline special. The cells climb up to the last tip.',
  H02: 'A Voronoi vase is a classic of 3D printing. This is the flat version.',
  H03: 'It is useful, quick to make and easy to give away.',
  H04: 'A project with a real use, which people see every day. The hours are not printed, they are part of the pattern.',
  H07: 'Christmas ornaments are small, quick to make, and wanted every year.',
  H09: 'A hard drive rack is one of the best known objects made with this editor. Start your own with this side, which has four 4.4 mm holes for M4 screws.'
};
const r1 = (v) => Math.round(v * 10) / 10;
const flat = (o, tol) => { // leave out points that lie closer than tol to the line between their neighbours
  if (o.length < 5) return o; const keep = new Set([0, o.length >> 1]);
  const go = (i, j) => { const p = o[i], q = o[j % o.length], x = q[0] - p[0], y = q[1] - p[1], l = Math.hypot(x, y) || 1; let w = -1, m = tol; for (let k = i + 1; k < j; k++) { const e = l > 1e-9 ? Math.abs((o[k][0] - p[0]) * y - (o[k][1] - p[1]) * x) / l : 0; if (e > m) { m = e; w = k; } } if (w > 0) { keep.add(w); go(i, w); go(w, j); } };
  go(0, o.length >> 1); go(o.length >> 1, o.length); return o.filter((_, i) => keep.has(i));
};
const picture = (raw, ref) => { // the real cells of the design, 160 units on the long side
  const d = check(raw), k = 160 / Math.max(d.w, d.h), w = work(d), r2 = (v) => Math.round(v * 100) / 100, by = new Map(); let real = 0, drawn = 0;
  const line = (r) => { const o = flat(r.map((p) => [p[0] * k, p[1] * k]), 0.06); real += Math.abs(area(r)) * k * k; drawn += Math.abs(area(o)); return 'M' + o.map((p) => p.map(r1).join(' ')).join('L') + 'Z'; };
  const edge = w.region.map(line).join('');
  for (const c of w.cells) { const f = colour(d)(c.i); by.set(f, (by.get(f) || '') + c.paths.map((p) => line(toPoints(p))).join('')); }
  if (Math.abs(drawn / real - 1) > 0.01) throw new Error(ref + ' differs: ' + r2(drawn / real)); // the picture has to show what a click loads
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${r1(d.w * k + 2)} ${r1(d.h * k + 2)}"><path fill="${frameColour(d)}" fill-rule="evenodd" d="${edge}"/>${[...by].map(([f, p]) => `<path fill="${f}" fill-rule="evenodd" d="${p}"/>`).join('')}</svg>\n`;
};
const list = []; let bytes = 0;
for (const t of TEXTS) {
  if (t.dropped) continue;
  for (const old of BOTH[t.ref] ? [false, true] : [false]) {
    const ref = t.ref + (old ? 'b' : ''), raw = { ...J[t.ref + (old ? '-1' : '')] }; if (!old && t.first) raw.follow = true;
    const title = t.title + (old ? ', ' + BOTH[t.ref] : ''); raw.custom = { ...raw.custom, name: title }; if (ref === 'A01') Object.assign(raw, { palette: ['#f08a3c', '#ffc83d'], parts: [0, 0, 1, 1, 0, 0, 0] }); // orange wings above, yellow below
    const a = JSON.stringify(raw) + '\n', b = picture(raw, ref); bytes += a.length + b.length; writeFileSync(new URL(ref + '.json', out), a); writeFileSync(new URL(ref + '.svg', out), b);
    list.push({ ref, title, group: t.group, use: t.use, story: STORY[t.ref] || t.story });
  }
}
writeFileSync(new URL('list.js', out), `// The designs of the shape library. Each has a design (ref.json) and a small picture (ref.svg) here. References never change, because links use them.\nexport const GROUPS = ${JSON.stringify(GROUPS)};\nexport const LIST = [\n${list.map((t) => '  ' + JSON.stringify(t)).join(',\n')}\n];\n`);
console.log(list.length, 'designs', Math.round(bytes / 1000) + ' kB');
