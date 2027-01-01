// Where the bumps come from: the same piece of the vase, close up, rolled and on grids of three sizes: node bumps.mjs
import fs from 'node:fs'; import path from 'node:path'; import { serve, chrome, here } from './serve.mjs'; import { out } from './stage.mjs';
const s = await serve(out), b = await chrome(), t = await b.open(s.url + '/stills.html', 360, 300, { wait: 1500, scale: 2 }), base = { object: 'vase', count: 150, small: 'low', pal: 'sea' };
for (const [name, d] of [['exact', { depth: 0 }], ['grid-rough', { depth: 2, step: 1.7 }], ['grid', { depth: 2 }], ['grid-fine', { depth: 2, step: 0.42 }], ['twin', { depth: 34 }]]) {
  const r = JSON.parse(await t.js(`(()=>{const r=S.show({...D.FIRST,...${JSON.stringify({ ...base, ...d })}});S.v.look([-0.95,0.3]);S.v.zoom(${name === 'twin' ? 2.2 : 4});return JSON.stringify([r.ms,r.tri,r.note,S.v.picture()])})()`)); fs.writeFileSync(path.join(here, `../page/pic/bump-${name}.webp`), Buffer.from(r[3].split(',')[1], 'base64')); console.log(name.padEnd(11), r[0].toFixed(0), 'ms', r[1], 'triangles, cell width', r[2][2] / 100); }
console.log(t.errors); b.close(); s.close(); process.exit();
