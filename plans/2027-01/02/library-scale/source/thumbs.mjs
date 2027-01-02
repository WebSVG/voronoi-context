// Takes the small pictures of the library: node thumbs.mjs            all sheets, into .cache/library-scale/pic
//                                          node thumbs.mjs try 0 40   only some entries, into .cache/library-scale/try.webp
import fs from 'node:fs'; import path from 'node:path'; import { stage, out } from './stage.mjs';
stage(); process.env.SITE = out; const { site } = await import('../../../../2026-12/31/ready-3d/source/site.mjs'); const { LIST, PIC } = await import('../page/list.js');
const { b, t } = await site('/shoot.html', 400, 400, { scale: 2, wait: 2500 }), { size: SIZE, each: EACH, cols: COLS } = PIC;
const take = async (ns, cols, size, q) => { const r = await t.js(`window.sheet(${JSON.stringify(ns)},${cols},${size},${q})`); if (typeof r === 'string') throw new Error(r); if (r.bad.length) console.log(r.bad); return r; };
console.log(LIST.length, 'entries', t.errors); const all = LIST.map((e) => e.n);
if (process.argv[2] === 'try') { const a = +process.argv[3], n = +process.argv[4], step = +process.argv[5] || 1, r = await take(Array.from({ length: n }, (_, i) => a + i * step), 10, 168, .8); fs.writeFileSync(out + '/try.webp', Buffer.from(r.data, 'base64')); console.log(r.ms.join(' ')); }
else {
  fs.rmSync(out + '/pic', { recursive: true, force: true }); fs.mkdirSync(out + '/pic'); const times = [];
  let next = 0; await Promise.all([1, 2, 3].map(async () => { for (let i; (i = next++) * EACH < LIST.length;) { const r = await take(all.slice(i * EACH, i * EACH + EACH), COLS, SIZE, .97); times.push(...r.ms); fs.writeFileSync(`${out}/pic/s${i}.webp`, Buffer.from(r.data, 'base64')); if (i % 10 === 0) process.stdout.write(i + ' '); } }));
  for (const k of ['tiny', 'covers']) fs.writeFileSync(`${out}/pic/${k}.webp`, Buffer.from(await t.js(`window.extra('${k}',.97)`), 'base64'));
  times.sort((a, b) => a - b); console.log('\nms for one shape: middle', times[times.length >> 1], '95 %', times[Math.floor(times.length * .95)], 'largest', times.at(-1));
}
if (process.argv[2] !== 'try') { // ImageMagick packs the edges harder than a browser does. That saves about 40 %
  const { execFile } = await import('node:child_process'), l = fs.readdirSync(out + '/pic'); const one = async () => { while (l.length) { const f = l.pop(); await new Promise((ok, no) => execFile('magick', [`${out}/pic/${f}`, '-quality', f[0] === 't' ? '55' : '70', '-define', 'webp:alpha-quality=15', '-define', 'webp:method=6', `${out}/pic/${f}`], (e) => e ? no(e) : ok())); } };
  await Promise.all(Array.from({ length: 10 }, one)); const s = fs.readdirSync(out + '/pic').map((f) => [f, fs.statSync(`${out}/pic/${f}`).size]); console.log('KB in all', Math.round(s.reduce((a, x) => a + x[1], 0) / 1024), 'tiny and covers', s.filter((x) => x[0][1] > '9').map((x) => Math.round(x[1] / 1024)));
}
console.log(t.errors); b.close(); process.exit();
