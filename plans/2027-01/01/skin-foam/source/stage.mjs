// Puts the page together in .cache/skin-foam, with three.js and the viewer of the editor, and takes its pictures: node stage.mjs [pics]
import fs from 'node:fs'; import path from 'node:path'; import { serve, chrome, here, voronoi } from './serve.mjs';
export const out = path.resolve(here, '../../../../../.cache/skin-foam');
fs.mkdirSync(out + '/three', { recursive: true }); fs.cpSync(path.join(here, '../page'), out, { recursive: true }); fs.copyFileSync(path.join(here, 'stills.html'), out + '/stills.html'); fs.copyFileSync(voronoi + '/3d/viewer.js', out + '/viewer.js'); fs.cpSync(voronoi + '/3d/three', out + '/three', { recursive: true });
if (process.argv[2] === 'pics' || process.argv[2] === 'flat') {
  const s = await serve(out), b = await chrome(), t = await b.open(s.url + '/stills.html', 360, 300, { wait: 1500, scale: 2 }), pics = path.join(here, '../page/pic'); fs.mkdirSync(pics, { recursive: true });
  const take = async (name, d, look = [-0.95, 0.42]) => { const r = await t.js(`(()=>{const r=S.show({...D.FIRST,...${JSON.stringify(d)}});S.v.look(${JSON.stringify(look)});return JSON.stringify([r.ms,r.tri,S.v.picture()])})()`); if (r.startsWith('ERR')) return console.log(name, r); const [ms, tri, pic] = JSON.parse(r); fs.writeFileSync(`${pics}/${name}.webp`, Buffer.from(pic.split(',')[1], 'base64')); console.log(name.padEnd(14), ms.toFixed(0).padStart(5), 'ms', tri); };
  if (process.argv[2] === 'flat') { const { pairs } = await import('./flat.mjs'); for (const p of pairs()) { fs.writeFileSync(`${pics}/flat-${p.id}.svg`, p.svg); await take('rolled-' + p.id, { object: 'pot', surface: 'open', bar: p.bar, count: p.own.length / 2, round: p.round, own: p.own, pal: p.pal }, [-Math.PI / 2, 0.3]); } console.log(t.errors); b.close(); s.close(); process.exit(); }
  const { READY } = await import('../page/design.js'); for (const [id, , , d] of READY) await take(id, d);
  const ball = { object: 'ball', count: 70, pal: 'sea' }; for (const [k, depth] of [[0, 0], [1, 34], [2, 60], [3, 100]]) { await take('way' + k, { ...ball, depth }); await take('cut' + k, { ...ball, depth, cut: true }, [-1.25, 0.18]); await take('wall' + k, { ...ball, depth, cut: true, inside: 'bubbles', pal: 'sand' }, [-1.25, 0.18]); }
  for (const f of ['open', 'pebbles', 'raised', 'hollows']) await take('s-' + f, { object: 'pot', surface: f, count: 45, bar: f === 'pebbles' ? 1.4 : 3.4, tone: f === 'open' ? 'one' : 'mix', pal: 'sand' });
  console.log(t.errors); b.close(); s.close(); process.exit();
}
