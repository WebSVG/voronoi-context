// Puts the mock-up together in .cache/measured-3d, with the parts of the editor it runs on, and tries it: node stage.mjs [test]
import fs from 'node:fs'; import path from 'node:path'; import { serve, chrome, voronoi } from '../../skin-foam/source/serve.mjs'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.resolve(here, '../../../../../.cache/measured-3d'); fs.rmSync(out, { recursive: true, force: true });
const put = (from, to) => { fs.mkdirSync(path.dirname(path.join(out, to)), { recursive: true }); fs.copyFileSync(from, path.join(out, to)); };
for (const f of fs.readdirSync(path.join(here, '../page'))) put(path.join(here, '../page', f), f);
for (const f of ['design', 'objects']) put(`${voronoi}/app/${f}.js`, `app/${f}.js`);
for (const f of fs.readdirSync(voronoi + '/engine')) if (f.endsWith('.js')) put(`${voronoi}/engine/${f}`, `engine/${f}`);
for (const f of ['viewer.js', 'worker.js', 'job.js', 'three-mf.js', 'core.wasm']) put(`${voronoi}/3d/${f}`, `3d/${f}`); for (const f of fs.readdirSync(voronoi + '/3d/three')) put(`${voronoi}/3d/three/${f}`, `3d/three/${f}`);
// the viewer of the editor, opened for the mock-up: its parts, and a scale that can stay
let s = fs.readFileSync(out + '/3d/viewer.js', 'utf8'); const r = (a, b) => { if (!s.includes(a)) throw new Error('viewer.js has changed: ' + a); s = s.replace(a, b); };
r('return {\n    look, draw, size,', 'return {\n    inner: { T, cam, scene, turn, r, body, plane, cap, shade, edge, hold, size: () => box.getSize(new T.Vector3()), rescale(k) { const b = body.geometry.boundingBox; body.scale.setScalar(k); for (const m of marks) m.scale.setScalar(k); box = b.clone(); box.min.multiplyScalar(k); box.max.multiplyScalar(k); r.shadowMap.needsUpdate = true; } },\n    look, draw, size,');
r('k = SIZE / Math.max(mm.w, mm.h)', 'k = hold.k || SIZE / Math.max(mm.w, mm.h)'); r('let cutAt = null,', 'const hold = { k: 0 }; let cutAt = null,'); fs.writeFileSync(out + '/3d/viewer.js', s);
if (process.argv[2] === 'test') {
  const s = await serve(out), b = await chrome(), wait = (n) => new Promise((r) => setTimeout(r, n));
  for (const [w, h] of [[1280, 1000], [390, 1000]]) for (const v of '123') {
    const t = await b.open(`${s.url}/index.html#${v}`, w, h, { wait: 2500, scale: 1, mobile: w < 560 }), js = async (q) => { const r = await t.js(q); if (String(r).startsWith('ERR')) console.log(w, v, q.slice(0, 80), r); return r; }, shot = async (n) => { await js(`document.getElementById('tabs').scrollIntoView()`); await wait(150); await t.shot(path.join(out, `../s/d-${w}-${v}-${n}.png`)); };
    const slide = async (k, x) => { await js(`(()=>{const e=document.getElementById('i-${k}');e.value=${x};e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))})()`); await wait(1300); }, dims = () => js('JSON.stringify(mock.d.solid.dims[mock.d.solid.object])');
    if (v === '3') await js(`document.getElementById('stay').click()`); await wait(700); await shot(0);
    const pull = (x, y) => js(`(()=>{const e=document.querySelector('#${v === '2' ? 'paper' : 'over'} [data-hold=w]');if(!e)return 'no dot';const r=e.getBoundingClientRect(),s=e.closest('svg'),p=(t,n,x,y)=>t.dispatchEvent(new PointerEvent(n,{bubbles:true,pointerId:1,clientX:x,clientY:y}));s.setPointerCapture=()=>{};p(e,'pointerdown',r.x+24,r.y+24);p(s,'pointermove',r.x+24+${x},r.y+24+${y});p(s,'pointerup',r.x+24+${x},r.y+24+${y});return 'ok'})()`);
    const a = [await dims(), await pull(25, -20)]; await wait(1300); a.push(await dims()); await shot(1); await slide('twin', 6); await shot(2); await js(`document.querySelector('[data-o=lamp]').click()`); await wait(1500); await slide('twin', 13); await slide('belly', 14); await shot(3); await js(`document.querySelector('[data-o=ball]').click()`); await wait(1500); await slide('skin', 3.5); await shot(4); if (v === '3') { await js('mock.touch("w")'); await wait(900); await shot(5); }
    console.log(w, v, ...a, 'sideways', await js('document.documentElement.scrollWidth>innerWidth'), await js(`document.getElementById('busy').hidden`), t.errors);
  }
  b.close(); s.close(); process.exit();
}
