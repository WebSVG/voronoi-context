// Upright around an object: how much of each net's bars lie flatter than 45°, and the longest such bar in cell widths.
// node lean.mjs <page/data.js>
import fs from 'node:fs'; const D = new Function(fs.readFileSync(process.argv[2], 'utf8').replace(/^\s*(const|let|var) D\s*=/, 'return ') )();
const un = (l) => l.map((q) => q.slice(0, 4).map((v) => v / 10)), T = 2 * Math.PI;
const star = (deg) => { const A = 1, r = A / 2, t = deg * T / 360, g = T / 4 - t, d = r * Math.sin(g) / Math.sin(T / 2 - g - T / 12), o = []; for (let k = 0; k < 6; k++) { const at = (q, a) => [q * Math.cos(a * T / 6), q * Math.sin(a * T / 6)]; o.push([...at(r, k), ...at(d, k + 0.5)], [...at(d, k + 0.5), ...at(r, k + 1)]); } return o; };
const tri = [[0, 0, 1, 0], [0, 0, 0.5, 0.866], [0, 0, -0.5, 0.866]], hex = [0, 1, 2].map((k) => [0, 0, Math.cos(k * T / 3 + T / 4), Math.sin(k * T / 3 + T / 4)]);
const show = (n, l) => { const out = []; for (const turn of [0, 1]) for (const tall of [1, 1.5, 1.8]) { let all = 0, flat = 0; for (const [a, b, c, d] of l) { let x = c - a, y = d - b; if (turn) [x, y] = [y, x]; y *= tall; const s = Math.hypot(x, y); all += s; if (Math.abs(y) < Math.abs(x) * 0.999) flat += s; } out.push(Math.round(100 * flat / all) + '%'); } console.log(n.padEnd(16), 'as drawn, x1.5, x1.8 tall:', out.slice(0, 3).join(' ').padEnd(16), ' turned by 90°:', out.slice(3).join(' ')); };
show('triangles', tri); show('honeycomb', hex); for (const d of [30, 38, 45, 52, 60, 66, 72]) show('star ' + d, star(d)); show('seeds joined', un(D.joined)); show('Voronoi', un(D.parted)); show('veins', un(D.veins));
