// Takes the pictures of the proposal with today's editor, from the checkout beside this repository: node pics.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { site } from '../../../../2026-12/31/ready-3d/source/site.mjs';
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '../page/pic/'), { b, t } = await site('/3d/', 900, 700);
const warm = ['#e07a3f', '#f0a868', '#f4d58d', '#fbf0d2'], calm = ['#1f6573', '#4f97a3', '#9cc9c8', '#e4f0ea'], rose = ['#9a3f7f', '#d9728a', '#f0a868', '#f8dcb0'];
const one = { object: 'lamp', net: 'open', inside: 'auto', twin: 0, wall: 1.6 }, shade = { h: 130, low: 120, top: 84, belly: 6 };
export const L = {
  shade: [{ count: 160, gap: 2, seed: 3 }, { ...one, small: 'low', ramp: warm, dims: { lamp: shade } }, [-0.9, 0.2]],
  'shade-even': [{ count: 160, gap: 2, seed: 3 }, { ...one, small: 'even', ramp: warm, dims: { lamp: shade } }, [-0.9, 0.2]],
  ball: [{ count: 170, gap: 2.2, seed: 2 }, { ...one, small: 'even', ramp: rose, dims: { lamp: { h: 128, low: 44, top: 44, belly: 48 } } }, [-0.9, 0.2]],
  tea: [{ count: 130, gap: 1.8, seed: 4 }, { ...one, small: 'low', twin: 7, ramp: calm, dims: { lamp: { h: 85, low: 74, top: 74, belly: 4 } } }, [-0.9, 0.35]],
  pot: [{ count: 70, gap: 2.4, seed: 8 }, { object: 'vase', net: 'pebbles', wall: 2.4, puff: 3, ramp: ['#7a3f24', '#b9603a', '#d98e5f', '#edbf97'], dims: { vase: { h: 105, w: 120, at: 75, neck: 116 } } }, [-0.9, 0.35]],
  bowl: [{ count: 110, gap: 2.6, seed: 5 }, { object: 'vase', net: 'open', inside: 'auto', twin: 0, wall: 2, small: 'low', ramp: ['#1f5c4a', '#3f8d6c', '#64a87f', '#a9c78a'], dims: { vase: { h: 60, w: 170, at: 75, neck: 170 } } }, [-0.9, 0.5]],
  pen: [{ count: 110, gap: 2.2, seed: 9, skin: 'honey' }, { object: 'vase', net: 'open', inside: 'auto', twin: 0, wall: 2.2, ramp: calm, dims: { vase: { h: 100, w: 82, at: 50, neck: 80 } } }, [-0.9, 0.35]],
  roller: [{ count: 120, gap: 1.6, seed: 7 }, { object: 'lamp', net: 'pebbles', wall: 3, puff: 5, ramp: ['#5b2a6e', '#9a3f7f', '#d9728a', '#f0a868'], dims: { lamp: { h: 150, low: 54, top: 54, belly: -4 } } }, [-0.9, 0.25]],
  candle: [{ count: 120, gap: 2, seed: 4 }, { object: 'lamp', net: 'open', inside: 'auto', twin: 0, wall: 1.8, small: 'low', ramp: rose, dims: { lamp: { h: 120, low: 96, top: 96, belly: -6 } } }, [-0.9, 0.3]],
  night: [{ count: 60, gap: 2.4, seed: 6, w: 100, h: 110, shape: 'round' }, { object: 'flat', look: 'raised', amounts: { raised: 2.4 }, floor: 0, high: 'level', mixed: 0, form: 'dome', bent: 22, stand: true, ramp: calm }, [-0.6, 0.3]],
  clear: [{ count: 150, gap: 1.6 }, { ...one, wall: 1.4, ramp: warm, dims: { lamp: { h: 90, top: 90, low: 120 } } }, [-0.95, 0.35]],
  soft: [{ count: 150, gap: 1.6 }, { ...one, wall: 1.4, twin: 8, ramp: warm, dims: { lamp: { h: 90, top: 90, low: 120 } } }, [-0.95, 0.35]],
  glow: [{}, {}, [-0.95, 0.35]],
};
for (const [id, [cells, solid, look]] of Object.entries(L)) { const u = await t.js(`window.readyPicture('foamlamp',${JSON.stringify(cells)},${JSON.stringify(solid)},${JSON.stringify(look)})`); if (!/^data/.test(u)) { console.log(id, String(u).slice(0, 300)); continue; } fs.writeFileSync(out + id + '.webp', Buffer.from(u.split(',')[1], 'base64')); }
console.log(t.errors); fs.writeFileSync(out + '../../../../../../.cache/lamps.html', '<body style="margin:0">' + Object.keys(L).map((i) => `<div style="float:left;font:16px sans-serif">${i}<br><img width=400 src="file:///${(out + i).replaceAll('\\', '/')}.webp"></div>`).join(''));
const u = await b.open('file:///' + path.resolve(out, '../../../../../../.cache/lamps.html').replaceAll('\\', '/'), 1640, 1280, { wait: 500 }), r = await u.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.resolve(out, '../../../../../../.cache/lamps.png'), Buffer.from((r.result || r).data, 'base64')); b.close(); process.exit();
