// Where the time of a 3D mock goes: node profile-3d.mjs [steps]
import fs from 'node:fs';
let s = fs.readFileSync(new URL('../page/kit.js', import.meta.url), 'utf8'); const mark = (find, name) => { if (s.split(find).length !== 2) throw Error(name); s = s.replace(find, `PROF.${name}=performance.now();` + find); };
s = 'export const PROF={};' + s; mark('const reach = max(P.bar, 3)', 'seeds'); mark('const id = new Int32Array', 'field'); mark('const nor = new Float32Array', 'net'); mark('const rgb = idea.pal', 'normals');
const { IDEAS, build, PROF: T } = await import('data:text/javascript;base64,' + Buffer.from(s).toString('base64')), res = +process.argv[2] || 110, sum = [0, 0, 0, 0, 0]; build(IDEAS[6], {}, 60);
for (const i of IDEAS) { const a = performance.now(); build(i, {}, res); const e = performance.now(), t = [T.seeds - a, T.field - T.seeds, T.net - T.field, T.normals - T.net, e - T.normals]; t.forEach((v, k) => { sum[k] += v; }); console.log(i.id.padEnd(9), ['seeds', 'field', 'surface', 'normals', 'colours'].map((n, k) => `${n} ${t[k].toFixed(0)}`.padEnd(13)).join(''), `all ${(e - a).toFixed(0)} ms`); }
const all = sum.reduce((a, b) => a + b); console.log('share    ', sum.map((v) => `${(v / all * 100).toFixed(0)} %`.padEnd(13)).join(''));
