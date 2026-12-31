// Serves the editor and opens a page of it in Chrome. SITE=<path> takes another checkout
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { browser } from '../../cell-patterns/source/chrome.mjs';
export const root = process.env.SITE || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../../../voronoi');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.wasm': 'application/wasm', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html'; try { const b = fs.readFileSync(f); r.setHeader('content-type', T[path.extname(f)] || 'x/y'); r.end(b); } catch { r.statusCode = 404; r.end(); } });
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); export const base = `http://127.0.0.1:${srv.address().port}`;
export const site = async (page, w, h, more = {}) => { const b = await browser(9300 + process.pid % 500), t = await b.open(base + page, w, h, { wait: 2000, ...more }); return { b, t }; };
