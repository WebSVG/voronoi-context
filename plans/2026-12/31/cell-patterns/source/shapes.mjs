// Writes voronoi/app/library/shapes.js: the outlines of the ready designs as small pictures. node shapes.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const lib = new URL('../../../../../../voronoi/app/library/', import.meta.url);
const NAMES = { P01: 'Flower', I02: 'Ring', H09: 'Panel with holes' };
const REFS = 'A01 A02 A03 A04 A05 A06 A08 A09 P01 P03 P05 P06 I02 I06 H01 H02 H03 H05 H06 H07 H08 H09 H11 H12 H13'.split(' ');
const { LIST } = await import(new URL('list.js', lib));
const out = REFS.map((ref) => {
  const d = { w: 200, h: 120, ...JSON.parse(readFileSync(new URL(ref + '.json', lib))) }, k = 100 / Math.max(d.w, d.h), w = +(d.w * k).toFixed(1), h = +(d.h * k).toFixed(1);
  return { ref, title: NAMES[ref] || LIST.find((x) => x.ref === ref).title, w, h, path: d.custom.rings.map((r) => 'M' + r.map(([x, y]) => `${+(x * w).toFixed(1)} ${+(y * h).toFixed(1)}`).join('L') + 'Z').join('') };
});
writeFileSync(new URL('shapes.js', lib), `// The outlines of the shape library, as small pictures. The exact outline is in the design with the same reference.\nexport const SHAPES = [\n${out.map((x) => '  ' + JSON.stringify(x)).join(',\n')}\n];\n`);
