// node --no-warnings export.mjs: writes the library of the editor to ../voronoi/app/library: one design and one small picture for each entry, and the list with the texts.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import TEXTS, { GROUPS } from './texts.mjs';
import { check, region, colour, frameColour } from '../../../../../../voronoi/app/design.js';
import { voronoi, clipToRegion, inset, area } from '../../../../../../voronoi/engine/index.js';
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
const picture = (raw) => { // small and light: cells with simple round corners, 160 units on the long side
  const d = check(raw), k = 160 / Math.max(d.w, d.h), reg = region(d), pts = d.pts.map(([u, v]) => [u * d.w, v * d.h]);
  const thin = (r, m) => { const o = []; for (const p of r) { const q = [p[0] * k, p[1] * k]; if (!o.length || Math.hypot(q[0] - o[o.length - 1][0], q[1] - o[o.length - 1][1]) > m) o.push(q); } return o; };
  const line = (r) => { const o = thin(r, 0.5); return o.length > 2 ? 'M' + o.map((p) => p.map(r1).join(' ')).join('L') + 'Z' : ''; };
  const soft = (r) => { const o = thin(r, 0.8); if (o.length < 3) return ''; if (d.round < 20) return line(r); const mid = (i) => { const a = o[i], b = o[(i + 1) % o.length]; return `${r1((a[0] + b[0]) / 2)} ${r1((a[1] + b[1]) / 2)}`; }; return `M${mid(o.length - 1)}` + o.map((p, i) => `Q${r1(p[0])} ${r1(p[1])} ${mid(i)}`).join('') + 'Z'; };
  const by = new Map(), inner = inset(reg, d.rim);
  voronoi(pts, d.w, d.h, d.gap).forEach((c, i) => { if (c.length < 3) return; const p = clipToRegion(c, inner).filter((r) => Math.abs(area(r)) * k * k > 0.6).map(soft).join(''), f = d.look === 'frame' && !d.frame && !d.colours ? d.tint : colour(d)(i); if (p) by.set(f, (by.get(f) || '') + p); });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${r1(d.w * k + 2)} ${r1(d.h * k + 2)}"><path fill="${frameColour(d)}" fill-rule="evenodd" d="${reg.map(line).join('')}"/>${[...by].map(([f, p]) => `<path fill="${f}" fill-rule="evenodd" d="${p}"/>`).join('')}</svg>\n`;
};
const list = []; let bytes = 0;
for (const t of TEXTS) {
  if (t.dropped) continue;
  for (const old of BOTH[t.ref] ? [false, true] : [false]) {
    const ref = t.ref + (old ? 'b' : ''), raw = { ...J[t.ref + (old ? '-1' : '')] }; if (!old && t.first) raw.follow = true;
    const title = t.title + (old ? ', ' + BOTH[t.ref] : ''); raw.custom = { ...raw.custom, name: title };
    const a = JSON.stringify(raw) + '\n', b = picture(raw); bytes += a.length + b.length; writeFileSync(new URL(ref + '.json', out), a); writeFileSync(new URL(ref + '.svg', out), b);
    list.push({ ref, title, group: t.group, use: t.use, story: STORY[t.ref] || t.story });
  }
}
writeFileSync(new URL('list.js', out), `// The designs of the shape library. Each has a design (ref.json) and a small picture (ref.svg) here. References never change, because links use them.\nexport const GROUPS = ${JSON.stringify(GROUPS)};\nexport const LIST = [\n${list.map((t) => '  ' + JSON.stringify(t)).join(',\n')}\n];\n`);
console.log(list.length, 'designs', Math.round(bytes / 1000) + ' kB');
