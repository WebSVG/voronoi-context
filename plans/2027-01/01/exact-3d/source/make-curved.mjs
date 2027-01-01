// Writes foam in a ball and in the wall of a vase: node make-curved.mjs <folder> [ball|wall|light]
import fs from 'node:fs'; import path from 'node:path'; import { ball, wall } from './foam-curved.mjs';
const [, , dir, only] = process.argv; fs.mkdirSync(dir, { recursive: true }); const file = path.join(dir, 'info.json'), info = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : {};
for (const [name, f] of [['foam-ball', ball], ['foam-wall', wall], ['foam-wall-light', () => wall({ close: 1e-3 })]]) if (!only || name.endsWith(only)) { const t = performance.now(), r = f(), text = r.s.text(), ms = performance.now() - t; fs.writeFileSync(path.join(dir, name + '.step'), text); info[name] = { volume: r.volume, holes: r.holes, windows: r.windows, shut: r.shut, faces: r.s.faces.length, open: r.s.open(), kB: Math.round(text.length / 1024), ms: Math.round(ms) }; console.log(name, JSON.stringify(info[name])); }
fs.writeFileSync(file, JSON.stringify(info));
