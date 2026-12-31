// Swaps the parts of a design in the page, goes to 2D and back, and takes pictures: SITE=<checkout> node combine-test.mjs <folder>
import { site, base } from './site.mjs'; const out = process.argv[2]; const { b, t } = await site('/3d/', 1280, 900, { scale: 1 }), w = (n) => new Promise((r) => setTimeout(r, n));
const has = () => t.js(`(()=>{const d=JSON.parse(localStorage.getItem('voronoi:design')),s=d.solid||{};return [d.shape==='custom'?d.custom.name:d.shape,d.skin||'free cells',s.look,s.high,s.form,s.edge,s.tone,s.stand,(d.palette||[d.tint]).join(' ')].join(', ')})()`), say = async (n) => { await w(1500); console.log(n.padEnd(34), await has(), '|', await t.js(`(document.getElementById('info')||{}).textContent||''`), '| undo', await t.js(`!document.querySelector('[data-do=undo]').disabled`)); };
const press = (q) => t.js(`document.querySelector('${q}').click()`), choose = async (kind, q) => { await press(`[data-choose=${kind}]`); await w(400); await press(q); };
await choose('ready', '[data-ref=lotus]'); await say('ready: lotus'); await t.shot(out + '/c1.png');
await choose('shape', '[data-simple=leaf]'); await say('shape: leaf'); await t.shot(out + '/c2.png');
await choose('pattern', '[data-skin=giraffe]'); await say('pattern: giraffe'); await t.shot(out + '/c3.png');
await press('[data-look=hollows]'); await say('relief: hollows'); await press('[data-form=arch]'); await say('form: arch'); await t.shot(out + '/c4.png');
await press('[data-tone=climb]'); await say('colours: low to high'); await press('[data-check=stand]'); await say('upright'); await t.shot(out + '/c5.png');
await choose('shape', '[data-shape=A01]'); await say('shape: butterfly');
await t.js(`location.href='${base}/'`); await w(1500); await say('now in 2D'); await t.shot(out + '/c6.png'); await press('[data-do=undo]'); await say('undo in 2D'); await press('[data-choose=ready]'); await w(500); await press('[data-ref=A04]'); await say('2D ready design: owl');
await t.js(`document.querySelector('.to3d').click()`); await w(1500); await say('back in 3D'); await t.shot(out + '/c7.png'); for (let i = 0; i < 3; i++) { await press('[data-do=undo]'); await say('undo in 3D'); }
await choose('ready', '[data-part="1"]'); await w(300); await press('[data-ref=tray]'); await say('only relief and form of the tray'); console.log('errors', t.errors);
for (const [n, x, y] of [['phone', 390, 844], ['tablet', 768, 1024], ['flat', 844, 390]]) { const p = await b.open(base + '/3d/', x, y, { wait: 1800, scale: 1 }); await p.shot(`${out}/s-${n}.png`); await p.js(`document.getElementById('rail-relief').click()`); await w(700); await p.shot(`${out}/r-${n}.png`); console.log(n, await p.js(`document.documentElement.scrollWidth`), p.errors); }
b.close(); process.exit();
