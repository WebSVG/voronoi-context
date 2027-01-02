// Pictures of the vases: node stills.mjs <folder with the .mesh files>. Uses the viewer of the editor, which is copied there
import fs from 'node:fs'; import path from 'node:path'; import { serve, chrome, here, voronoi } from '../../../01/skin-foam/source/serve.mjs';
const dir = path.resolve(process.argv[2]), to = path.resolve(here, '../../../02/foam-nature/page/pic');
fs.cpSync(voronoi + '/3d/three', dir + '/three', { recursive: true }); fs.copyFileSync(voronoi + '/3d/viewer.js', dir + '/viewer.js'); fs.copyFileSync(path.resolve(here, '../../exact-3d/source/stills.html'), dir + '/index.html');
const s = await serve(dir), b = await chrome(), t = await b.open(s.url + '/index.html', 480, 400, { wait: 1500, scale: 2 }), red = [0.62, 0.09, 0.16];
for (const n of ['today', 'settled', 'dry', 'wet', 'both']) for (const cut of [0, 1]) {
  const r = await t.js(`show('${n}.mesh',0,${JSON.stringify(red)}).then(()=>{v.cut(null);v.look([-0.95,0.35]);${cut ? `v.cut({axis:'y',at:0.5});v.look([-1.35,0.3]);` : ''}v.zoom(${cut ? 1.5 : 1.5});return v.picture()})`);
  fs.writeFileSync(`${to}/vase-${n}${cut ? '-cut' : ''}.webp`, Buffer.from(r.split(',')[1], 'base64')); }
console.log(t.errors); b.close(); s.close(); process.exit();
