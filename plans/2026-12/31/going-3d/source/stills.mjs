// Draws page/pic/<idea>.jpg with the mock kit in Chrome, four browsers at once: node stills.mjs [id ...]
// node stills.mjs --shot <page> <file> <width> <height> [dark]  takes one picture of a page
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { browser } from '../../cell-patterns/source/chrome.mjs'; import { IDEAS } from '../page/kit.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.css': 'text/css' };
const srv = http.createServer((q, r) => { try { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(fs.existsSync(f) ? f : path.join(root, 'diagrams', path.basename(f)))); } catch { r.statusCode = 404; r.end(); } });
await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const url = `http://127.0.0.1:${srv.address().port}/`, port = 9300 + process.pid % 500, a = process.argv.slice(2);
if (a[0] === '--shot') {
  const b = await browser(port), t = await b.open(url + a[1], +a[3], +a[4], { dark: a[5] === 'dark', mobile: +a[3] < 600, wait: 3000 }); await t.shot(a[2], true); console.log(a[2], await t.js('document.documentElement.scrollWidth+" x "+document.documentElement.scrollHeight'), t.errors); b.close();
} else {
  const ids = IDEAS.map((i) => i.id).filter((i) => !a.length || a.includes(i)); fs.mkdirSync(root + '/page/pic', { recursive: true });
  await Promise.all([0, 1, 2, 3].slice(0, ids.length).map(async (k) => {
    const b = await browser(port + k), t = await b.open(url + 'source/stills.html', 640, 560);
    for (let id; (id = ids.shift());) { const u = await t.js(`still('${id}')`); if (!String(u).startsWith('data')) { console.log(id, u, t.errors); continue; } fs.writeFileSync(`${root}/page/pic/${id}.jpg`, Buffer.from(u.split(',')[1], 'base64')); }
    b.close();
  }));
}
srv.close(); process.exit();
