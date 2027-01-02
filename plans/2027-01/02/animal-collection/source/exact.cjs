// How well smooth spline faces follow the formula of an animal: node exact.cjs
// A piece of a bar is a small patch. It is laid on the formula along one direction, written as one bicubic face, and compared in between.
const A = require('../page/animals.js'), fs = require('fs');
let n = 7; const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); };
const nodes = [0, 1 / 4, 3 / 4, 1], lag = (t) => nodes.map((a, i) => nodes.reduce((s, b, j) => j === i ? s : s * (t - b) / (a - b), 1)), out = {};
for (const [name, L, W] of [['bar 10 x 2 mm, one face', 10, 2], ['bar 10 x 2 mm, two faces', 5, 2], ['bar 10 x 2 mm, four faces', 2.5, 2]]) { const all = [], each = {};
  for (const id of [...Object.keys(A.FOUR), ...Object.keys(A.OTHER)]) { const s = A.shape(id), F = A.formula(s, 2.4), f = s.body, m = A.build(id, { res: 40, net: false }), P = m.pos, mine = [];
    for (let k = 0; k < 250; k++) { const q = 9 * Math.floor(rnd() * P.length / 9), p = [P[q], P[q + 1], P[q + 2]]; if (p[2] < 4 || Math.abs(f(...p)) > .05 || s.parts.some((a) => a.calm && a.f(p[0], Math.abs(p[1]), p[2]) < 3)) continue; if (Math.abs(p[1]) < 6) continue;
      const g = A.grad(f, ...p, .01).slice(0, 3), a = unit(cross(g, [rnd() - .5, rnd() - .5, rnd() - .5])), b = cross(g, a); let ok = true;
      const on = (u, v) => { const o = p.map((c, i) => c + (u - .5) * L * a[i] + (v - .5) * W * b[i]); let t = 0; for (let i = 0; i < 30; i++) { const d = f(o[0] - g[0] * t, o[1] - g[1] * t, o[2] - g[2] * t), e = (f(o[0] - g[0] * (t + .001), o[1] - g[1] * (t + .001), o[2] - g[2] * (t + .001)) - d) / .001; if (Math.abs(e) < .25) { ok = false; break; } t -= d / e; if (Math.abs(d) < 1e-10) break; } return t; };
      const V = nodes.map((u) => nodes.map((v) => on(u, v))); let worst = 0; for (let i = 0; i <= 12 && ok; i++) for (let j = 0; j <= 6; j++) { const x = lag(i / 12), y = lag(j / 6); let h = 0; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) h += V[r][c] * x[r] * y[c]; worst = Math.max(worst, Math.abs(h - on(i / 12, j / 6))); } if (ok) { all.push(worst); mine.push(worst); } }
    mine.sort((x, y) => x - y); each[id] = +mine[Math.floor(mine.length * .95)].toFixed(4); }
  all.sort((x, y) => x - y); const at = (q) => +all[Math.floor((all.length - 1) * q)].toFixed(5); out[name] = { patches: all.length, middle: at(.5), of95: at(.95), of99: at(.99), largest: at(1), each95: each }; }
console.log(JSON.stringify(out, null, 1)); fs.writeFileSync(__dirname + '/../data/exact.json', JSON.stringify(out, null, 1));
