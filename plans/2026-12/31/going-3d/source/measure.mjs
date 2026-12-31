// time, triangles and closedness of every mock: node measure.mjs [res]
import { IDEAS, build, check } from '../page/kit.js';
const parts = (m) => { const up = Int32Array.from({ length: m.pos.length / 3 }, (_, i) => i), r = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }; for (let t = 0; t < m.idx.length; t += 3) { up[r(m.idx[t])] = r(m.idx[t + 1]); up[r(m.idx[t + 1])] = r(m.idx[t + 2]); } let n = 0; up.forEach((u, i) => { if (u === i) n++; }); return n; };
for (const i of IDEAS) { const m = build(i, {}, +process.argv[2] || 90), c = check(m); console.log(i.id.padEnd(10), `${Math.round(m.ms)} ms`.padStart(8), `${m.idx.length / 3} tri`.padStart(12), `step ${m.h.toFixed(2)}`, `open ${c.open} crowded ${c.crowded} surfaces ${parts(m)}`); }
