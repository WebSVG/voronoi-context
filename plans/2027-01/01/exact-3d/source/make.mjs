// Writes the exact solids: node make.mjs <folder>
import fs from 'node:fs'; import path from 'node:path'; import { flat, vase } from './solids.mjs'; import { foam } from './foam-solid.mjs';
const dir = process.argv[2]; fs.mkdirSync(dir, { recursive: true }); const info = {};
for (const [name, f] of [['flat', () => flat()], ['vase-skin', () => vase()], ['vase-double', () => vase({ depth: 12, bar: 2.4, round: 30, count: 110 })], ['foam-open', () => foam()]]) { const t = performance.now(), r = f(), text = r.s.text(), ms = performance.now() - t; fs.writeFileSync(path.join(dir, name + '.step'), text); info[name] = { volume: r.volume, holes: r.holes, windows: r.windows, faces: r.s.faces.length, open: r.s.open(), kB: Math.round(text.length / 1024), ms: Math.round(ms) }; console.log(name, JSON.stringify(info[name])); }
fs.writeFileSync(path.join(dir, 'info.json'), JSON.stringify(info));
