// Writes outlines.js from designs of the shape library: node outlines.mjs, here in source/
import { readFileSync, writeFileSync } from 'node:fs';
const lib = new URL('../../../../../../voronoi/app/library/', import.meta.url);
const pick = [['A05', 'Cat'], ['H06', 'Heart'], ['H02', 'Vase'], ['A08', 'Whale']];
const out = pick.map(([ref, t]) => { const d = JSON.parse(readFileSync(new URL(ref + '.json', lib))); const k = Math.sqrt(24000 / (d.w * d.h)); return { t, w: +(d.w * k).toFixed(1), h: +(d.h * k).toFixed(1), rings: d.custom.rings.map((r) => r.map((p) => p.map((v) => +v.toFixed(4)))) }; });
writeFileSync(new URL('../page/outlines.js', import.meta.url), 'export const OUTLINES = ' + JSON.stringify(out) + ';\n');
