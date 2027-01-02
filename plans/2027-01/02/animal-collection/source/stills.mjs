// Pictures of the sketches: node stills.mjs <out.png> '{"ids":["duck"],"turn":-0.6,"opt":{"net":false}}' [width] [height]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { browser } from '../../../../2026-12/31/cell-patterns/source/chrome.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), [out, o = '{}', w = 1600, h = 990] = process.argv.slice(2), b = await browser(9300 + process.pid % 500);
const t = await b.open('file:///' + path.join(here, 'stills.html').replaceAll('\\', '/') + '#' + encodeURIComponent(o), +w, +h, { wait: 4500 }), r = await t.send('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(out, Buffer.from((r.result || r).data, 'base64')); console.log(t.errors); b.close(); process.exit();
