// Puts the page together: node build.mjs <out.html> <data.js, made by source/pagedata.mjs>
import { readFileSync as r, writeFileSync } from 'node:fs'; const here = new URL('.', import.meta.url);
let h = r(new URL('index.html', here), 'utf8').replace('/*DATA*/', () => r(process.argv[3], 'utf8')).replace('/*CODE*/', () => r(new URL('code.js', here), 'utf8')); h = h.replace(/src="(pic\/[^"]+)"/g, (_, f) => `src="data:image/webp;base64,${r(new URL(f, here)).toString('base64')}"`); writeFileSync(process.argv[2], h); console.log((h.length / 1e3).toFixed(0) + ' kB');
