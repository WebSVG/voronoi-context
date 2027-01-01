// Puts the mock-up together in .cache/object-settings, with the parts of the editor it runs on, and tries it: node stage.mjs [test]
import fs from 'node:fs'; import path from 'node:path'; import { serve, chrome, voronoi } from '../../skin-foam/source/serve.mjs'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.resolve(here, '../../../../../.cache/object-settings'); fs.rmSync(out, { recursive: true, force: true });
const put = (from, to) => { fs.mkdirSync(path.dirname(path.join(out, to)), { recursive: true }); fs.copyFileSync(from, path.join(out, to)); };
for (const f of fs.readdirSync(path.join(here, '../page'))) put(path.join(here, '../page', f), f);
for (const f of ['design', 'objects']) put(`${voronoi}/app/${f}.js`, `app/${f}.js`);
for (const f of fs.readdirSync(voronoi + '/engine')) if (f.endsWith('.js')) put(`${voronoi}/engine/${f}`, `engine/${f}`);
for (const f of ['viewer.js', 'worker.js', 'job.js', 'three-mf.js', 'core.wasm']) put(`${voronoi}/3d/${f}`, `3d/${f}`); for (const f of fs.readdirSync(voronoi + '/3d/three')) put(`${voronoi}/3d/three/${f}`, `3d/three/${f}`);
for (const f of ['netvase', 'shade', 'foamball', 'butterfly']) put(`${voronoi}/3d/ready/${f}.webp`, `pic/${f}.webp`);
if (process.argv[2] === 'test') {
  const s = await serve(out), b = await chrome(), wait = (n) => new Promise((r) => setTimeout(r, n));
  for (const [w, h] of [[1280, 1000], [390, 1000]]) for (const v of 'abc') {
    const t = await b.open(`${s.url}/index.html#${v}`, w, h, { wait: 2500, scale: 1, mobile: w < 560 }), js = async (q) => { const r = await t.js(q); if (String(r).startsWith('ERR')) console.log(w, v, q, r); return r; }, tap = async (q) => { await js(`document.querySelector('${q}').click()`); await wait(900); }, shot = async (n) => { await js(`document.getElementById('tabs').scrollIntoView()`); await wait(200); await t.shot(path.join(out, `../s/m-${w}-${v}-${n}.png`)); };
    await shot(0); await tap('[data-do=object]'); await shot(1); await tap('[data-o=lamp]'); await js(`(()=>{const e=document.querySelector('[data-k=low][type=range]');e.value=150;e.dispatchEvent(new Event('input',{bubbles:true}))})()`); await wait(900); await shot(2);
    await tap('[data-do=done]'); const a = await js('JSON.stringify(mock.d.solid.dims)'); await tap(v === 'b' ? '#tag' : '[data-do=object]'); const again = await js('mock.page'); for (const o of ['ball', 'flat', 'vase']) { if (v === 'b') await tap('[data-do=all]'); await tap(`[data-o=${o}]`); }
    if (v === 'b') await js(`(()=>{const e=document.querySelector('[data-hold="0"]'),r=e.getBoundingClientRect(),p=(n,x,y)=>e.dispatchEvent(new PointerEvent(n,{bubbles:true,clientX:x,clientY:y}));p('pointerdown',r.x+22,r.y+22);p('pointermove',r.x+52,r.y+2);p('pointerup',r.x+52,r.y+2)})()`); await wait(600); const pulled = await js('JSON.stringify(mock.d.solid.dims.vase||null)'); await shot(3); await tap('[data-do=cancel]');
    console.log(w, v, a, 'again', again, 'pulled', pulled, 'after cancel', await js('JSON.stringify([mock.d.solid.object,mock.d.solid.dims])'), 'sideways', await js('document.documentElement.scrollWidth>innerWidth'), await js(`document.getElementById('info').textContent`), t.errors);
  }
  b.close(); s.close(); process.exit();
}
