// Puts the page and the parts of the editor it uses into .cache/ready-3d: node together.mjs. SITE=<path> takes another checkout of the editor
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = process.env.SITE || path.resolve(here, '../../../../../../voronoi'), out = path.resolve(here, '../../../../../.cache/ready-3d'), page = path.join(here, '../page');
const { DESIGNS } = await import('../page/designs.js');
fs.rmSync(out, { recursive: true, force: true }); fs.cpSync(page, out, { recursive: true });
fs.writeFileSync(out + '/facts.js', 'export const FACTS = ' + fs.readFileSync(here + '/facts.json', 'utf8').trim() + ';\n');
for (const f of ['lamp', 'vase', 'bracelet', 'stones']) fs.copyFileSync(path.join(here, `../../going-3d/page/pic/${f}.jpg`), `${out}/pic/later-${f}.jpg`);
const take = ['app/design.js', '3d/job.js', '3d/viewer.js', '3d/core.wasm', '3d/three/three.module.min.js', '3d/three/three.core.min.js', '3d/three/OrbitControls.js', '3d/three/RoomEnvironment.js', ...fs.readdirSync(root + '/engine').filter((f) => f.endsWith('.js')).map((f) => 'engine/' + f), ...DESIGNS.filter((x) => x.from).map((x) => `app/library/${x.from}.json`)];
for (const f of take) { fs.mkdirSync(path.dirname(`${out}/kit/${f}`), { recursive: true }); fs.copyFileSync(path.join(root, f), `${out}/kit/${f}`); }
fs.copyFileSync(root + '/3d/three/LICENSE', out + '/kit/3d/three/LICENSE.txt');
console.log(fs.readdirSync(out, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.relative(out, path.join(f.parentPath, f.name)).replaceAll('\\', '/')).join('\n'));
