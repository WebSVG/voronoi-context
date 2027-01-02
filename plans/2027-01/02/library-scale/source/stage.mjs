// Puts the page together in .cache/library-scale, with the parts of the editor it runs on: node stage.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), plans = path.resolve(here, '../../../..'), voronoi = path.resolve(plans, '../../voronoi');
export const out = path.resolve(plans, '../.cache/library-scale');
const put = (from, to, change = (s) => s) => { const f = path.join(out, to); fs.mkdirSync(path.dirname(f), { recursive: true }); if (/\.(wasm|webp)$/.test(f)) fs.copyFileSync(from, f); else fs.writeFileSync(f, change(fs.readFileSync(from, 'utf8'))); };
export const stage = () => {
  for (const d of ['engine', 'app', '3d', 'library']) fs.rmSync(path.join(out, d), { recursive: true, force: true });
  for (const f of fs.readdirSync(path.join(here, '../page'))) if (/\.\w+$/.test(f)) put(path.join(here, '../page', f), f);
  for (const f of fs.readdirSync(path.join(here, '../page/shots'))) put(path.join(here, '../page/shots', f), 'shots/' + f);
  for (const f of ['design', 'objects']) put(`${voronoi}/app/${f}.js`, `app/${f}.js`);
  for (const f of fs.readdirSync(voronoi + '/engine')) if (f.endsWith('.js')) put(`${voronoi}/engine/${f}`, `engine/${f}`);
  put(`${voronoi}/3d/viewer.js`, '3d/viewer.js', (s) => { const a = 'sun.position.set(-110, -80, 190)'; if (!s.includes(a)) throw new Error('viewer.js has changed'); return s.replace(a, 'sun.position.set(-62, -70, 215)'); }); // a shorter shadow fits into a small picture
  for (const f of ['job.js', 'three-mf.js', 'core.wasm']) put(`${voronoi}/3d/${f}`, `3d/${f}`);
  for (const f of ['OrbitControls.js', 'RoomEnvironment.js', 'three.core.min.js', 'three.module.min.js', 'LICENSE']) put(`${voronoi}/3d/three/${f}`, `3d/three/${{ LICENSE: 'LICENSE.txt', 'three.core.min.js': 'three.core.js' }[f] || f}`);
  // the worker of the editor without its jobs: only the part that builds
  put(`${voronoi}/3d/worker.js`, '3d/build.js', (s) => { const i = s.indexOf('let d = null, kept'); if (i < 0) throw new Error('worker.js has changed'); return s.slice(0, i) + 'export { build };\n'; });
  put(path.resolve(here, '../../animal-collection/page/animals.js'), 'animals.js', (s) => s.replace(/if \(typeof module[^\n]*/, 'export default ANIMALS;'));
  const refs = [...new Set(fs.readFileSync(path.join(here, '../page/list.js'), 'utf8').match(/'[APIH]\d\d[a-z]?'/g).map((s) => s.slice(1, -1)))]; fs.writeFileSync(out + '/library.json', '{\n' + refs.map((r) => `"${r}":${JSON.stringify(JSON.parse(fs.readFileSync(`${voronoi}/app/library/${r}.json`, 'utf8')))}`).join(',\n') + '\n}\n');
};
if (process.argv[1] === fileURLToPath(import.meta.url)) { stage(); console.log(out); }
