// How long one animal takes and how many openings it gets: node time.cjs
const A = require('../page/animals.js');
for (const id of [...Object.keys(A.FOUR), ...Object.keys(A.OTHER)]) { const t = performance.now(), m = A.build(id), s = m.box[1].map((c, k) => Math.round(c - m.box[0][k])); console.log(id.padEnd(9), Math.round(performance.now() - t) + ' ms', m.pos.length / 9 + ' triangles', m.holes + ' openings', s.join(' x ') + ' mm', m.parts + ' parts'); }
