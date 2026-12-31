// The top bar of the 2D editor has to stay one row: node bar-test.mjs. Prints the widths where it does not.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = process.env.SITE || path.resolve(here, '../../../../../../voronoi'), src = fs.readFileSync(path.resolve(here, '../../cell-patterns/source/chrome.mjs'), 'utf8').replace('return{js,', 'return{send,js,'), { browser } = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html'; try { const b = fs.readFileSync(f); r.setHeader('content-type', T[path.extname(f)] || 'x/y'); r.end(b); } catch { r.statusCode = 404; r.end(); } }); await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const b = await browser(9300 + process.pid % 500);
for (const height of [844, 390]) for (const mode of ['side', 'under']) {
  const t = await b.open(`http://127.0.0.1:${srv.address().port}/`, 1280, height, { wait: 900 }), bad = []; await t.js(`localStorage.setItem('voronoi:controls','"${mode}"');location.reload()`); await new Promise((ok) => setTimeout(ok, 900));
  for (let width = 320; width <= 1400; width += 10) {
    await t.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    if (await t.js(`(async()=>{await new Promise(r=>setTimeout(r,60));const k=[...document.querySelectorAll('.bar>*')].filter(e=>e.offsetWidth>1&&getComputedStyle(e).position!=='absolute').map(e=>e.getBoundingClientRect()),low=Math.min(...k.map(r=>r.bottom));return k.some(r=>r.top>=low||r.right>innerWidth)})()`)) bad.push(width);
  }
  console.log(`height ${height}, ${mode}:`, bad.length ? 'not one row at ' + bad.join(' ') : 'one row everywhere'); await t.close();
}
b.close(); srv.close(); process.exit();
