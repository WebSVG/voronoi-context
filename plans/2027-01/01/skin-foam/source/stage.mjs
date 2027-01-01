// Puts the page together in .cache/skin-foam, with three.js and the viewer of the editor, and takes its pictures: node stage.mjs [pics]
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { serve, chrome, here, voronoi } from './serve.mjs';
export const out = path.resolve(here, '../../../../../.cache/skin-foam');
fs.mkdirSync(out + '/three', { recursive: true }); fs.cpSync(path.join(here, '../page'), out, { recursive: true }); fs.copyFileSync(path.join(here, 'stills.html'), out + '/stills.html'); fs.mkdirSync(out + '/engine', { recursive: true }); for (const f of ['skins', 'geometry', 'voronoi', 'seeds', 'follow']) fs.copyFileSync(`${voronoi}/engine/${f}.js`, `${out}/engine/${f}.js`); fs.cpSync(voronoi + '/3d/three', out + '/three', { recursive: true });
if (process.argv[2] === 'pics' || process.argv[2] === 'flat') {
  const s = await serve(out), b = await chrome(), t = await b.open(s.url + '/stills.html', 360, 300, { wait: 1500, scale: 2 }), pics = path.join(here, '../page/pic'); fs.mkdirSync(pics, { recursive: true });
  const take = async (name, d, look = [-0.95, 0.42]) => { const r = await t.js(`(()=>{const r=S.show({...D.FIRST,...${JSON.stringify(d)}});S.v.look(${JSON.stringify(look)});return JSON.stringify([r.ms,r.tri,S.v.picture()])})()`); if (r.startsWith('ERR')) return console.log(name, r); const [ms, tri, pic] = JSON.parse(r); fs.writeFileSync(`${pics}/${name}.webp`, Buffer.from(pic.split(',')[1], 'base64')); console.log(name.padEnd(14), ms.toFixed(0).padStart(5), 'ms', tri); };
  if (process.argv[2] === 'flat') { const { pairs } = await import('./flat.mjs'); for (const p of pairs()) { fs.writeFileSync(`${pics}/flat-${p.id}.svg`, p.svg); await take('rolled-' + p.id, { object: 'pot', dim: { h: 95, top: 80, low: 80 }, surface: 'open', bar: p.bar, count: p.own.length / 2, round: p.round, own: p.own, pal: p.pal }, [-Math.PI / 2, 0.3]); } console.log(t.errors); b.close(); s.close(); process.exit(); }
  const { READY, OBJECTS, PATTERNS, dimsOf } = await import(pathToFileURL(out + '/design.js')); for (const [id, , d] of READY) await take(id, d);
  for (const o in OBJECTS) await take('o-' + o, { object: o, dim: dimsOf(o), count: Math.round(OBJECTS[o].n * 0.8), pal: 'sea' });
  for (const p in PATTERNS) await take('p-' + p, { object: 'pot', dim: dimsOf('pot'), pattern: p, count: 80, bar: 2.6, pal: 'sand' });
  for (const f of ['open', 'pebbles', 'raised', 'hollows']) await take('s-' + f, { object: 'pot', dim: dimsOf('pot'), surface: f, count: 45, bar: f === 'pebbles' ? 1.4 : 3.4, tone: f === 'open' ? 'one' : 'mix', pal: 'sand' });
  // the same piece as it is in each file
  const X = await import(pathToFileURL(out + '/export.js')), v = READY[1][2]; for (const k in X.FORMATS) { const f = X.FORMATS[k]; fs.writeFileSync(`${pics}/x-${k}.webp`, Buffer.from((await t.js(`(()=>{S.show({...D.FIRST,...${JSON.stringify({ ...v, err: f.tri ? 0.1 : 0.01 })}},false,${JSON.stringify({ grey: !!f.grey, flat: !!f.tri, lines: f.lines || '' })});S.v.look('near');return S.v.picture()})()`)).split(',')[1], 'base64')); }
  console.log(t.errors); b.close(); s.close(); process.exit();
}
