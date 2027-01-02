// Goes through the 3D page of the editor: SITE=<checkout> node page-test.mjs <width> <height>. Presses every choice on every object, moves every slider, and saves every format. ONLY=vase,lamp tries only these
import { site } from '../../../../2026-12/31/ready-3d/source/site.mjs'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const [, , w = 1280, h = 800, page = '/3d/'] = process.argv, { b, t } = await site(page, +w, +h, { mobile: +w < 560 }), wait = (n) => new Promise((r) => setTimeout(r, n)), bad = []; let n = 0; const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'save-'));
await t.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dir }); await wait(1500);
const js = async (s) => { const r = await t.js(s); if (String(r).startsWith('ERR')) bad.push(s.slice(0, 90) + ' ' + String(r).slice(0, 200)); return r; };
const idle = async () => { for (let i = 0; i < 150; i++) { await wait(40); if (await js(`document.getElementById('busy').hidden && !!window.lastMs && (document.getElementById('note').hidden || /^(Wrapped around|Your flat drawing)/.test(document.getElementById('note').textContent))`)) return; } bad.push('busy or a message: ' + await js(`document.getElementById('note').textContent`)); };
const shown = `[...document.querySelectorAll('#panel button, #panel input, #move button, #move input, .bar button, .bar a')].filter((e) => e.offsetParent && !e.closest('.off') && !(e.matches('.n') && e.readOnly)).length`;
const reach = []; const press = async (q) => { n++; await js(`document.querySelector('${q}').click()`); await idle(); if (await js('document.documentElement.scrollWidth > innerWidth')) bad.push('sideways after ' + q); };
const below = await js(`document.body.dataset.mode === 'under'`), sec = (id) => below ? `[data-j=${id}]` : `[data-open=${id}]`;
const show = async (id) => { if (!await js(`document.getElementById('sec-${id}').classList.contains('on')`)) await press(sec(id)); };
// the page for the object. all: also moves each of its sliders to both ends, and looks from all sides
const is = () => js('studio.now.solid?.object || "flat"'), quiet = async () => { for (let i = 0; i < 200; i++) { await wait(40); if (await js('!studio.state.busy')) return; } bad.push('the object page is busy'); };
const keep = async (o, all) => {
  if (!all && await is() === o) return; n++; await js(`document.getElementById('tostudio').click()`); await js(`document.querySelector('#studio [data-object=${o}]').click()`); await quiet(); const first = await js('JSON.stringify(studio.state.d.solid)');
  if (all) for (const k of await js(`[...document.querySelectorAll('#studio [data-size]')].map((e) => e.dataset.size)`)) for (const to of ['max', 'min', 'mid']) { n++; await js(`(() => { const e = document.querySelector('#studio [data-size=${k}]'); e.value = '${to}' === 'mid' ? (+e.min + +e.max) / 3 : e.${to}; for (const t of ['input', 'change']) e.dispatchEvent(new Event(t, { bubbles: true })); })()`); await quiet(); for (const az of [-1.2, 0.1, 1.6]) { await js(`studio.state.view.look([${az}, 0.4])`); await wait(40); } const say = await js(`document.getElementById('sbusy').hidden ? '' : document.getElementById('sbusy').textContent`), nan = await js(`/NaN|undefined|null/.test(document.getElementById('sdraw').innerHTML)`); if (say || nan) bad.push(`${o} ${k} ${to}: ${say} ${nan ? 'a broken drawing' : ''}`); }
  await js(`document.querySelector('#studio [data-done]').click()`); await idle(); if (all) { await press('[data-do=undo]'); await keep(o); }
};
reach.push(['start', await js(shown)]);
for (const object of (process.env.ONLY || 'flat,vase,lamp,pot,ball').split(',')) {
  await keep(object, true);
  for (const id of await js(`[...document.querySelectorAll('#panel .sec')].filter((s) => !s.hidden && !['sec-start','sec-export'].includes(s.id)).map((s) => s.id.slice(4))`)) {
    await keep(object); await show(id); reach.push([object + ' ' + id, await js(shown)]);
    for (const q of await js(`[...document.querySelectorAll('#bd-${id} button')].filter((e) => e.offsetParent && !e.closest('.off') && !e.dataset.choose && e.dataset.do !== 'studio').map((e) => e.id ? '#' + e.id : Object.entries(e.dataset).map(([k, v]) => '[data-' + k + '="' + v + '"]')[0])`)) await press(q);
    if (id === 'surface' && await js(`!!document.querySelector('[data-net=open]').offsetParent`)) await press('[data-net=open]'); // the last one pressed has no depth
    if (id === 'surface') for (let i = 0; i < 99 && await js(`!!document.querySelector('[data-nature][aria-pressed=true]')`); i++) await press('[data-do=undo]'); // a style of foam has many cells, and every later step would be slow
    for (const q of await js(`[...document.querySelectorAll('#bd-${id} input[type=checkbox]')].filter((e) => e.offsetParent && !e.closest('.off')).map((e) => '#' + e.id)`)) { await press(q); if (q === '#check-auto') for (const k of ['net', 'double', 'foam']) { await press(`[data-inside=${k}]`); for (const v of [0, 99]) await js(`(() => { const e = document.getElementById('twin'); e.value = ${v}; e.dispatchEvent(new Event('input', { bubbles: true })); })()`), await idle(); } await press(q); }
    for (const q of await js(`[...document.querySelectorAll('#bd-${id} input[type=range], #bd-start input[type=range]')].filter((e) => e.offsetParent && !e.closest('.off')).map((e) => e.id)`)) for (const to of ['min', 'max']) { n++; await js(`(() => { const e = document.getElementById('${q}'); e.value = e.${to}; e.dispatchEvent(new Event('input', { bubbles: true })); })()`); await idle(); if (to === 'max') { await press('[data-do=undo]'); if (!await js(`document.querySelector('[data-do=undo]').disabled`)) await press('[data-do=undo]'); await keep(object); } }
  }
  await show('export'); await wait(900); reach.push([object + ' export', await js(shown)]);
  await js(`document.querySelector('[data-xopen=stl]').click()`); for (let i = 0; i < 100 && !await js(`!!document.getElementById('export').dataset.ready`); i++) await wait(100);
  for (const k of ['step', 'mf', 'stl', 'own']) if (!await js(`document.querySelector('[data-xsave=${k}]').disabled`)) { await js(`document.querySelector('[data-xsave=${k}]').click()`); await wait(700); const s = await js(`document.getElementById('xsay').textContent`); if (!/saved/.test(s)) bad.push(k + ': ' + s); }
  if (await js(`document.getElementById('export').scrollWidth > innerWidth`)) bad.push('export is too wide'); await js(`document.querySelector('#export [data-close]').click()`);
}
await press('[data-do=cut]'); for (const a of ['x', 'x', 'y', 'z']) await press(`[data-axis=${a}]`); await press('[data-do=cut]');
for (const f of fs.readdirSync(dir)) console.log(f, fs.statSync(path.join(dir, f)).size); console.log('saved in', dir);
console.log(w, 'presses', n, 'bad', bad, t.errors, 'most in reach', reach.sort((a, b) => b[1] - a[1]).slice(0, 3).join(' | '), 'start', reach.find((r) => r[0] === 'start')[1]); b.close(); process.exit();
