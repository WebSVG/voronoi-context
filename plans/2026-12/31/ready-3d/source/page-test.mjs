// Opens the page that together.mjs made, at several sizes: node page-test.mjs <folder for pictures>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { browser } from '../../cell-patterns/source/chrome.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../../.cache/ready-3d'), out = process.argv[2], T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); try { const b = fs.readFileSync(f); r.setHeader('content-type', T[path.extname(f)] || 'x/y'); r.end(b); } catch { r.statusCode = 404; r.end(); } }); await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const b = await browser(9300 + process.pid % 500), w = (n) => new Promise((ok) => setTimeout(ok, n));
for (const [n, x, y] of [['wide', 1280, 860], ['pane', 720, 900], ['phone', 390, 844]]) {
  const t = await b.open(`http://127.0.0.1:${srv.address().port}/index.html`, x, y, { wait: 2500, scale: 1 }); await t.shot(`${out}/${n}-top.jpg`);
  console.log(n, await t.js(`JSON.stringify({wide:document.documentElement.scrollWidth,cards:document.querySelectorAll('article').length,hint:document.getElementById('hint').textContent})`));
  if (n === 'wide') { for (let i = 0; i < 20; i++) { await t.js(`document.getElementById('next').click()`); await w(700); const h = await t.js(`document.getElementById('name').textContent+': '+document.getElementById('hint').textContent`); if (!h.endsWith('Drag to turn')) console.log(h); } await t.js(`document.querySelector('[data-of=bowl][data-v=keep]').click()`); }
  await t.js(`document.querySelectorAll('img').forEach(i=>i.loading='eager');document.querySelector('[data-g="${n === 'wide' ? 0 : 2}"]').scrollIntoView()`); await w(900); await t.shot(`${out}/${n}-cards.jpg`); await t.js(`document.querySelector('.new-band').scrollIntoView()`); await w(500); await t.shot(`${out}/${n}-new.jpg`); console.log('errors', t.errors);
}
b.close(); srv.close(); process.exit();
