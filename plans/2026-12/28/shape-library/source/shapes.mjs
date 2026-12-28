// All candidates. `node build.mjs` turns them into designs of the editor.
import { readFileSync } from 'node:fs';
import { S, L, mirror, flip, both, limb, ring, polar, box, shape, edge, fill, twin, design, random, PI, inside } from './kit.mjs';

const near = (rings, min, max) => { const d = edge(rings); return (p) => Math.max(min, Math.min(max, d(p))); }; // small cells along the outline
const at = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
const wheel = (r, n, turn = 0, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => { const [x, y] = at(r, 2 * PI * (i + turn) / n - PI / 2); return [cx + x, cy + y]; });
const D = {};

D.butterfly = () => ({ ...JSON.parse(readFileSync(new URL('./butterfly.json', import.meta.url))), pts: JSON.parse(readFileSync(new URL('./butterfly.json', import.meta.url))).pts });

D.dragonfly = () => {
  const up = S([[2, -4, 1], [28, -17], [66, -27], [94, -29], [106, -23], [100, -13], [72, -6], [36, -1], [2, 1, 1]]), low = S([[2, 3, 1], [34, 3], [68, 8], [92, 17], [98, 27], [86, 35], [58, 35], [26, 26], [6, 14], [2, 9, 1]]);
  const body = mirror([[0, -21], [6, -19], [8, -13], [5, -8], [6.5, 0], [6, 10], [3.4, 18], [3, 40], [3.6, 70], [3, 90], [0, 95]]);
  const w = shape([up, low]), size = (p) => Math.max(2.6, 9 - 0.055 * p[0] - (p[1] < 0 ? Math.max(0, (p[1] + 0.27 * p[0]) * 0.16) : Math.max(0, (p[1] - 0.1 * p[0]) * 0.16)));
  const pts = twin(fill(w, 190, { size, seed: 5 })), spine = [-16, -4, 5, 14, 24, 34, 44, 54, 64, 74, 84, 91].map((y) => [0, y]);
  return design('Dragonfly', shape([up, low, flip(up), flip(low), body]), [...pts, ...spine], 200, { gap: 0.7, rim: 0.8, round: 35, look: 'pieces', tint: '#8fd3d6', frame: '#10343b' });
};

D.turtle = () => {
  const shell = mirror([[0, -50], [20, -47], [37, -30], [43, -4], [36, 24], [18, 45], [0, 54]]), head = S([[0, -78], [9, -74], [11, -63], [8, -46], [-8, -46], [-11, -63], [-9, -74]]);
  const fore = S([[30, -34], [52, -46], [76, -36], [92, -12], [94, 4, 1], [80, -6], [60, -16], [36, -14]]), hind = S([[24, 32], [40, 42], [50, 58], [48, 66, 1], [34, 60], [16, 46]]);
  const r = shape([shell, head, fore, flip(fore), hind, flip(hind)]);
  const scutes = [[0, -36], [0, -17], [0, 3], [0, 22], [0, 38], ...both([[20, -28], [23, -7], [21, 15], [14, 33]]).flat()], margin = L([[7, -46], [24, -40], [36, -25], [40, -5], [35, 20], [21, 40], [5, 49]], 3);
  const inShell = [...scutes, ...margin, ...flip(margin)], limbs = shape([fore, hind]).map((x) => x), out = fill(limbs, 62, { size: near(limbs, 2.2, 6), seed: 3 }).filter((p) => !inside(p, [mirror([[0, -54], [24, -50], [42, -32], [48, -4], [41, 27], [21, 50], [0, 59]])]));
  const hd = both([[4.5, -71], [5.5, -61], [4, -53]]).flat();
  return design('Turtle', r, [...inShell, ...out, ...flip(out), ...hd], 150, { gap: 1.8, rim: 1.2, round: 45, look: 'pieces', tint: '#5fb08a', frame: '#12312b' });
};

D.owl = () => {
  const body = mirror([[0, -84], [16, -90], [37, -108, 1], [44, -80], [44, -52], [51, -22], [53, 16], [43, 58], [22, 80], [0, 84]]), feet = S([[8, 78], [24, 78], [26, 90], [16, 94], [6, 90]]), r = shape([body, feet, flip(feet)], [ring(20, -60, 6.2, 6.2, 40), ring(-20, -60, 6.2, 6.2, 40), S([[0, -52, 1], [4.5, -46], [0, -36, 1], [-4.5, -46]])]);
  const eye = [...wheel(10, 12, 0.5, 20, -60), ...wheel(18, 15, 0.5, 20, -60)].filter((p) => p[0] > 2.4), rows = [];
  for (let j = 0; j < 11; j++) for (let i = 0; i < 9; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * 11.5, y = -32 + j * 11; if (Math.abs(x) < 50 && inside([x, y], r)) rows.push([x, y]); }
  const crown = [[8, -83], [20, -84], [30, -90], [36, -100], [42, -72], [40, -84]];
  return design('Owl', r, [...eye, ...flip(eye), ...crown, ...flip(crown), ...rows, ...flip(rows).filter((p) => p[0] < -0.1), [12, 87], [20, 87], [-12, 87], [-20, 87]], 110, { gap: 1.6, rim: 1.6, round: 55, look: 'pieces', tint: '#e2a65b', frame: '#33211a' });
};

D.cat = () => {
  const body = mirror([[0, -90], [9, -90], [15, -94], [26, -112, 1], [31, -92], [31, -76], [24, -62], [18, -52], [26, -34], [38, -6], [44, 26], [40, 50], [26, 60], [0, 61]]), tail = limb([[26, 52], [52, 56], [72, 44], [76, 22], [66, 6], [70, -10]], 14, 7), r = shape([body, tail]);
  return design('Cat', r, fill(r, 150, { size: near(r, 2.4, 13), seed: 8 }), 110, { gap: 1.5, rim: 1.4, round: 70, look: 'frame', tint: '#f6efe3', frame: '#2b2530' });
};

D.stag = () => {
  const face = mirror([[0, -24], [12, -22], [18, -8], [15, 14], [10, 34], [11, 48], [6, 56], [0, 57]]), ear = S([[13, -14], [28, -26], [48, -26, 1], [38, -12], [16, -4]]);
  const ant = [limb([[8, -18], [18, -40], [42, -58], [58, -84], [52, -116]], 9, 3.5), limb([[15, -32], [9, -50], [15, -70]], 6.5, 3), limb([[37, -54], [32, -74], [33, -98]], 6.5, 3), limb([[53, -72], [70, -88], [76, -110]], 6, 3), limb([[45, -60], [66, -62], [84, -76]], 6, 3)];
  const r = shape([face, ear, flip(ear), ...ant, ...ant.map(flip)]);
  return design('Stag', r, [...twin(fill([r].flat(), 230, { size: near(r, 1.7, 7), seed: 4 }))], 170, { gap: 1.1, rim: 1, round: 60, look: 'pieces', tint: '#c98a5a', frame: '#2a1a14' });
};

D.elephant = () => {
  const body = S([[-68, -46], [-54, -61], [-34, -62], [-18, -57], [6, -64], [42, -60], [66, -38], [73, -6], [70, 26], [73, 60, 1], [47, 60, 1], [45, 34], [38, 16], [12, 20], [-12, 16], [-13, 34], [-11, 60, 1], [-37, 60, 1], [-38, 30], [-44, 6], [-58, 0], [-64, 14], [-70, 34], [-80, 48], [-96, 46], [-99, 34], [-92, 30], [-88, 37], [-82, 24], [-80, -2], [-76, -26]]);
  const tail = limb([[66, -34], [80, -16], [81, 12]], 5, 3), tusk = limb([[-60, -4], [-72, 6], [-88, 4]], 6, 2.5), ear = limb([[-42, -46], [-22, -44], [-12, -24], [-20, -4], [-34, -4], [-42, -16]], 1.8, 1.8), eye = ring(-59, -28, 2.2, 2.2, 20), r = shape([body, tail, tusk], [ear, eye]);
  return design('Elephant', r, fill(r, 170, { size: near(r, 2.6, 13), seed: 12 }), 170, { gap: 1.7, rim: 1.4, round: 55, look: 'pieces', tint: '#a9b4c2', frame: '#28303a' });
};

D.whale = () => {
  const body = S([[-104, 2], [-96, -20], [-74, -36], [-40, -43], [-4, -38], [32, -24], [62, -13], [84, -14], [98, -28], [122, -40, 1], [114, -22], [106, -10], [116, 4], [122, 20, 1], [102, 12], [86, 2], [66, 6], [38, 20], [2, 32], [-38, 36], [-74, 30], [-98, 16]]), fin = S([[-46, 24], [-22, 24], [-10, 48], [-12, 70, 1], [-30, 54]]), r = shape([body, fin], [ring(-78, -2, 2.4, 2.4, 20)]);
  const lines = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) lines.push([-92 + i * 11 + j * 2, 10 + j * 6 + i * 0.35 - (i < 2 ? 3 : 0)]);
  return design('Whale', r, fill(r, 150, { size: (p) => 5 + 9 * Math.max(0, 1 - Math.hypot((p[0] + 40) / 95, (p[1] + 12) / 34)), keep: lines, seed: 6 }), 220, { gap: 1.9, rim: 1.6, round: 60, look: 'pieces', tint: '#5b9bd0', frame: '#0f2740' });
};

D.fish = () => {
  const body = S([[-84, 2, 1], [-66, -18], [-30, -35], [8, -32], [40, -13], [56, -7], [78, -34], [98, -42, 1], [86, 0], [98, 42, 1], [78, 34], [56, 9], [40, 15], [8, 33], [-30, 36], [-66, 21]]), top = S([[-36, -30], [-20, -54], [16, -58, 1], [18, -44], [32, -18]]), low = S([[-14, 32], [2, 54], [22, 56, 1], [22, 24]]), r = shape([body, top, low], [ring(-61, -4, 3.2, 3.2, 20)]);
  const scales = [], belly = [S([[-44, 2], [-36, -28], [4, -28], [44, -6], [44, 8], [4, 29], [-36, 31]])];
  for (let i = 0; i < 14; i++) for (let j = -5; j < 6; j++) { const g = 1 - i * 0.035, p = [-46 + i * 7.4, (j + (i % 2) / 2) * 8.6 * g + 1]; if (inside(p, belly)) scales.push(p); }
  return design('Fish', r, fill(r, scales.length + 78, { keep: scales, size: (p) => p[0] < -40 ? 1.5 : 1, seed: 3 }), 180, { gap: 1.4, rim: 1.3, round: 50, look: 'pieces', tint: '#ef7b45', frame: '#3a1712' });
};

D.octopus = () => {
  const head = mirror([[0, -92], [24, -86], [39, -62], [38, -38], [27, -18], [30, 0], [16, 12], [0, 14]]), arms = [limb([[20, -8], [46, -12], [68, -30], [88, -34], [97, -20], [88, -10]], 16, 3.5), limb([[20, 0], [48, 12], [76, 6], [100, 10], [108, 26], [97, 34]], 16, 3.5), limb([[14, 4], [34, 32], [60, 42], [82, 52], [80, 70], [67, 68]], 16, 3.5), limb([[7, 6], [14, 38], [26, 62], [40, 82], [30, 96], [19, 89]], 15, 3.5)];
  const r = shape([head, ...arms, ...arms.map(flip)], [ring(14, -34, 4.4, 5, 24), ring(-14, -34, 4.4, 5, 24)]);
  return design('Octopus', r, twin(fill(r, 330, { size: near(r, 2, 11), seed: 9 })), 180, { gap: 1.3, rim: 1.1, round: 75, look: 'pieces', tint: '#e0637c', frame: '#32122b' });
};

const spiral = (n, r, pow = 0.5, from = 0) => Array.from({ length: n }, (_, i) => at(r * ((i + 0.5 + from) / (n + from)) ** pow, i * PI * (3 - Math.sqrt(5))));
D.sunflower = () => {
  const N = 26, petal = (a) => { const t = (a * N / (2 * PI)) % 1; return 68 + 30 * Math.sin(PI * t) ** 0.7; }, r = shape([polar(petal, 520)]);
  return design('Sunflower', r, [...spiral(310, 63, 0.62), ...wheel(71, N, 0.5), ...wheel(86, N, 0.5)], 160, { gap: 1, rim: 0.9, round: 65, look: 'pieces', tint: '#f2b632', frame: '#3b2412' });
};

D.monstera = () => {
  const side = L([[0, -58], [16, -76], [44, -76], [68, -52], [78, -18], [70, 20], [48, 54], [22, 80], [0, 100]], 24), n = side.length, H = [[0, -58, 1]], cuts = [[0.33, -40], [0.46, -16], [0.59, 8], [0.72, 32], [0.84, 54]];
  let i = 8; for (const [t, y] of cuts) { const k = Math.round(t * n); for (; i < k - 4; i += 9) H.push(side[i]); const a = side[k - 3], b = side[k + 3], q = [17 + 6 * (1 - t), y]; H.push([...a, 1], [a[0] + (q[0] - a[0]) * 0.75, a[1] + (q[1] - a[1]) * 0.75 - 1.5], [q[0] - 1.5, q[1] + 1.5], [b[0] + (q[0] - b[0]) * 0.75, b[1] + (q[1] - b[1]) * 0.75 + 1.5], [...b, 1]); i = k + 8; } for (; i < n - 6; i += 9) H.push(side[i]); H.push([0, 100, 1]);
  const stem = limb([[0, -56], [2, -84], [-4, -112]], 5, 4), holes = [[13, -46], [13, -22], [12, 2], [10, 26]].flatMap(([x, y]) => both(S([[x - 4, y + 2], [x + 1, y - 3], [x + 7, y - 6], [x + 3, y + 2]]))), r = shape([mirror(H), stem], holes);
  return design('Monstera', r, fill(r, 210, { size: near(r, 3, 6.5), seed: 7 }), 150, { gap: 1.3, rim: 1.2, round: 55, look: 'pieces', tint: '#3f9b63', frame: '#0f2e22' });
};

D.ginkgo = () => {
  const r = shape([mirror([[0, -34, 1], [5, -56], [20, -72], [42, -72], [66, -60], [86, -38], [94, -16, 1], [70, -10], [40, 4], [14, 30], [3, 46], [2.6, 70], [4, 88], [0, 89]])]), pts = [];
  for (let k = 0; k < 9; k++) { const R = 14 * 1.27 ** k, n = [2, 4, 6, 9, 13, 18, 24, 30, 36][k]; for (let i = 0; i < n; i++) { const a = -PI / 2 + ((i + 0.5) / n - 0.5) * 2.75, p = [R * Math.cos(a), 44 + R * Math.sin(a)]; if (inside(p, r)) pts.push(p); } }
  return design('Ginkgo', r, [...pts, [0, 44], [0, 54], [0, 64], [0, 74], [0, 84]], 140, { gap: 1.1, rim: 1, round: 45, look: 'pieces', tint: '#e9c545', frame: '#3d3413' });
};

D.feather = () => {
  const bend = ([x, y, c]) => [x + 14 * Math.sin((y + 100) / 200 * PI), y, c], r = shape([S([[2, -112, 1], [16, -92], [25, -60], [27, -28], [25, -14, 1], [13, -20], [24, 2], [24, 26], [19, 42, 1], [10, 34], [15, 52], [9, 72], [0, 82, 1], [-10, 70], [-19, 46], [-23, 24, 1], [-12, 18], [-25, 4], [-27, -28], [-23, -62], [-12, -94]].map(bend)), limb([[0, 70], [0, 92], [0, 122]].map(bend), 3.6, 2.4)]), pts = [];
  for (let s = 0; s < 34; s++) for (const m of [-1, 1]) for (let k = 0; k < 4; k++) { const p = bend([m * (2.6 + k * 6.6), 78 - s * 6 - k * 6.4 + (m > 0 ? 3 : 0)]); if (inside(p, r)) pts.push(p); }
  return design('Feather', r, [...pts, ...[88, 98, 108, 117].map((y) => bend([0, y]))], 75, { gap: 0.8, rim: 0.8, round: 45, look: 'pieces', tint: '#4fa3a5', frame: '#162c3a' });
};

D.nautilus = () => {
  const b = 0.176, R = (a) => 100 * Math.exp(b * (a - 6 * PI)), pt = (a, k = 1) => at(R(a) * k, a), out = Array.from({ length: 200 }, (_, i) => pt(4 * PI + 2 * PI * i / 199)), r = shape([[...out, ...L([pt(6 * PI), [72, -8], pt(4 * PI)], 12).slice(1, -1)]]), pts = [];
  for (let a = 6 * PI - 0.62, i = 0; R(a) > 4; a -= 0.235, i++) pts.push(pt(a, 0.68));
  const lip = [[88, -4], [66, -14], [84, -20], [60, -4]];
  return design('Nautilus', r, [...pts, [0, 0], ...lip.slice(0, 1)], 150, { gap: 1.5, rim: 1.6, round: 30, look: 'pieces', tint: '#e8b48f', frame: '#4a2318' });
};

D.tree = () => {
  const crown = polar((a) => 74 + 5 * Math.cos(9 * a) + 3 * Math.sin(5 * a + 1), 300).map(([x, y]) => [x * 1.08, y * 0.9 - 26]), trunk = S([[-9, 20], [-10, 60], [-20, 84], [-48, 98, 1], [-20, 95], [-6, 100, 1], [4, 93], [24, 101, 1], [48, 96, 1], [20, 82], [10, 60], [9, 20]]), r = shape([crown, trunk]);
  const wood = [[0, 92], [-14, 88], [15, 89], [-30, 95], [32, 95], [0, 74], [0, 58], [0, 42], [0, 26], [0, 10], [-13, -4], [14, -6], [-27, -18], [28, -20], [0, -14], [-40, -30], [42, -32], [0, -34], [-14, -36], [15, -38]];
  return design('Tree', r, fill(r, 260, { keep: wood, size: (p) => p[1] > 40 ? 9 : Math.max(3.4, 13 - 0.13 * Math.hypot(p[0], p[1] - 12)), seed: 5, smooth: 2 }), 170, { gap: 1.4, rim: 1.2, round: 75, look: 'pieces', tint: '#7fb55b', frame: '#2f2417' });
};

D.bulge = () => {
  const r = [box(-80, -80, 160, 160)], pts = [];
  for (let j = -22; j <= 22; j++) for (let i = -20; i <= 20; i++) { const x = (i + (j & 1) / 2) * 6.6, y = j * 5.7, f = 1 + 1.75 * Math.exp(-(x * x + y * y) / 1500); if (Math.abs(x * f) < 80 && Math.abs(y * f) < 80) pts.push([x * f, y * f]); }
  return design('Bulge', r, pts, 180, { gap: 1.1, rim: 2, round: 70, look: 'pieces', tint: '#ff5a4e', frame: '#1c1140' });
};

D.vortex = () => {
  const r = shape([ring(0, 0, 80, 80, 160)], [ring(0, 0, 6, 6, 40)]), pts = []; for (let k = 0; k < 15; k++) pts.push(...wheel(76 * 0.853 ** k, 22, k * 0.72));
  return design('Vortex', r, pts, 180, { gap: 1.1, rim: 1.6, round: 60, look: 'pieces', tint: '#36b3c9', frame: '#0d1b3a' });
};

D.dunes = () => {
  const r = [box(0, 0, 240, 120)], pts = [], Y = (j, x) => 9 * j - 6 + 8.5 * Math.sin(x / 26 + j * 0.62);
  for (let j = 0; j < 15; j++) for (let x = 1 + (j % 2) * 3; x < 240;) { const a = Y(j, x), b = Y(j + 1, x), h = Math.max(2.2, b - a); if ((a + b) / 2 > 0.5 && (a + b) / 2 < 119.5) pts.push([x, (a + b) / 2]); x += 2.2 + h * 0.62; }
  return design('Dunes', r, pts, 240, { gap: 1.1, rim: 2, round: 75, look: 'pieces', tint: '#f0b47a', frame: '#7c2f1d' });
};

D.radiolarian = () => {
  const r = shape([polar((a) => { const t = Math.abs(((a * 12 / (2 * PI)) % 1 + 1) % 1 - 0.5) * 2; return 66 + 34 * t ** 9; }, 720)]), pts = [[0, 0], ...wheel(12, 6), ...wheel(23, 12, 0.5), ...wheel(34, 12), ...wheel(45, 24, 0.5), ...wheel(54, 36, 0.5), ...wheel(62, 48, 0.5), ...wheel(72, 12), ...wheel(82, 12), ...wheel(91, 12)];
  return design('Radiolarian', r, pts, 170, { gap: 1.7, rim: 1.4, round: 90, look: 'frame', tint: '#f6f2e6', frame: '#1c6f86' });
};

D.giraffe = () => { const r = [box(0, 0, 210, 130)]; return design('Giraffe coat', r, fill(r, 68, { size: (p) => 1 + 0.9 * Math.exp(-(((p[0] - 95) / 70) ** 2 + ((p[1] - 62) / 45) ** 2)), seed: 21, smooth: 1, tries: 5 }), 210, { gap: 4.2, rim: 0, round: 28, look: 'pieces', tint: '#a65a2a', frame: '#f4dfb6' }); };

D.eye = () => {
  const r = shape([S([[-100, 4, 1], [-62, -32], [0, -52], [62, -34], [100, 0, 1], [60, 32], [0, 46], [-60, 34]])], [ring(0, -3, 13, 13, 60)]), iris = [...wheel(18, 26, 0, 0, -3), ...wheel(26, 26, 0.5, 0, -3), ...wheel(36, 39, 0, 0, -3)];
  return design('Eye', r, fill(r, iris.length + 46, { keep: iris, size: (p) => 6 + Math.abs(p[0]) * 0.03, seed: 4 }), 200, { gap: 1.4, rim: 1.6, round: 40, look: 'pieces', tint: '#6fb7d8', frame: '#1b1d2b' });
};

D.mandala = () => {
  const r = shape([polar((a) => 88 + 9 * Math.abs(Math.cos(8 * a)), 640)], [ring(0, 0, 5, 5, 40)]);
  return design('Mandala', r, [...wheel(11, 8), ...wheel(22, 16, 0.5), ...wheel(33, 16), ...wheel(45, 16, 0.5), ...wheel(55, 32, 0.5), ...wheel(65, 32), ...wheel(77, 16), ...wheel(76, 16, 0.5), ...wheel(88, 16), ...wheel(88, 32, 0.5)], 180, { gap: 1.8, rim: 1.6, round: 80, look: 'pieces', tint: '#b7568f', frame: '#2a1038' });
};

D.lamp = () => {
  const A = 1.05, arc = (R, a, b) => Array.from({ length: 60 }, (_, i) => at(R, a + (b - a) * i / 59)), r = [[...arc(210, -PI / 2 - A, -PI / 2 + A), ...arc(100, -PI / 2 + A, -PI / 2 - A)]];
  return design('Lamp shade', r, fill(r, 260, { size: (p) => 3 + 11 * Math.max(0, (Math.hypot(...p) - 100) / 110) ** 1.3, seed: 3, smooth: 2, tries: 10 }), 380, { gap: 2.4, rim: 5, round: 85, look: 'frame', tint: '#ffd98a', frame: '#3a2a22' });
};

D.vase = () => {
  const r = shape([mirror([[0, -90, 1], [22, -90, 1], [20, -78], [15, -58], [24, -32], [44, 2], [48, 34], [38, 66], [24, 84, 1], [0, 84, 1]])]);
  return design('Vase', r, twin(fill(r, 230, { size: (p) => 3 + 9 * Math.max(0, (p[1] + 90) / 174) ** 1.5, seed: 11 })), 120, { gap: 1.6, rim: 2, round: 80, look: 'frame', tint: '#f3e7d8', frame: '#2f6f86' });
};

D.fan = () => {
  const r = shape([S([[0, -96], [44, -88], [78, -54], [84, -10], [62, 28], [26, 48], [9, 56], [-9, 56], [-26, 48], [-62, 28], [-84, -10], [-78, -54], [-44, -88]]), S([[-7, 48, 1], [7, 48, 1], [6, 90], [9, 122], [0, 128], [-9, 122], [-6, 90]])]), pts = [];
  for (let k = 0; k < 9; k++) { const R = 16 * 1.32 ** k, n = [3, 5, 7, 11, 15, 21, 27, 33, 39][k]; for (let i = 0; i < n; i++) { const a = -PI / 2 + ((i + 0.5) / n - 0.5) * Math.min(5, 2 + k * 0.28), p = [R * Math.cos(a), 52 + R * Math.sin(a)]; if (inside(p, r) && p[1] < 50) pts.push(p); } }
  return design('Hand fan', r, [...pts, [0, 58], [0, 76], [0, 94], [0, 112], [0, 124]], 200, { gap: 1.8, rim: 2.4, round: 60, look: 'frame', tint: '#fff4ec', frame: '#d1495b' });
};

D.clock = () => {
  const r = shape([ring(0, 0, 100, 100, 180)], [ring(0, 0, 4, 4, 40)]), hours = wheel(75, 12), quarter = (i) => i % 3 ? 14 : 19;
  const keep = [...hours, ...hours.flatMap((h, i) => wheel(quarter(i), 10, i * 10 / 12, ...h)).filter((p, i, a) => Math.hypot(...p) < 97 && a.findIndex((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 5) === i), ...wheel(11, 12, 0.5)];
  return design('Wall clock', r, fill(r, keep.length + 95, { keep, size: () => 1, seed: 5 }), 300, { gap: 3.4, rim: 4, round: 85, look: 'frame', tint: '#f7f4ec', frame: '#26323a' });
};

D.moon = () => {
  const o = Array.from({ length: 90 }, (_, i) => at(80, 0.72 + (2 * PI - 1.44) * i / 89)), c = 34, q = 80 * Math.sin(0.72), R = Math.hypot(80 * Math.cos(0.72) - c, q), t = Math.atan2(q, 80 * Math.cos(0.72) - c), n = Array.from({ length: 70 }, (_, i) => { const p = at(R, 2 * PI - t - (2 * PI - 2 * t) * i / 69); return [p[0] + c, p[1]]; }), r = shape([[...o, ...n.slice(1, -1)]]);
  return design('Moon', r, fill(r, 150, { size: near(r, 2, 12), seed: 14 }), 150, { gap: 1.7, rim: 1.6, round: 90, look: 'pieces', tint: '#f5e3a1', frame: '#1d2450' });
};

D.heart = () => {
  const r = shape([Array.from({ length: 200 }, (_, i) => { const a = 2 * PI * i / 200; return [16 * Math.sin(a) ** 3 * 5, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 5]; })]);
  return design('Heart', r, fill(r, 170, { size: near(r, 2.4, 20), seed: 2 }), 140, { gap: 1.7, rim: 1.6, round: 80, look: 'pieces', tint: '#e5484d', frame: '#3d0f1c' });
};

D.bauble = () => {
  const r = shape([ring(0, 0, 60, 60, 140), box(-13, -72, 26, 16, 3), ring(0, -80, 11, 11, 50)], [ring(0, -80, 6.5, 6.5, 40)]), star = [[0, 0], ...wheel(13, 6), ...wheel(24, 6, 0.5), ...wheel(29, 6), ...wheel(38, 12, 0.25), ...wheel(38, 12, 0.75), ...wheel(48, 18, 0.5), ...wheel(55, 36, 0.5)];
  return design('Bauble', r, [...star, [-7, -65], [7, -65], ...wheel(8.8, 7, 0, 0, -80)], 90, { gap: 1.3, rim: 1.2, round: 60, look: 'pieces', tint: '#f0f4f7', frame: '#a3202f' });
};

D.window = () => {
  const r = shape([[...Array.from({ length: 40 }, (_, i) => { const p = at(120, PI + i / 39 * (PI / 3)); return [p[0] + 60, p[1]]; }), ...Array.from({ length: 40 }, (_, i) => { const p = at(120, -PI / 3 + i / 39 * (PI / 3)); return [p[0] - 60, p[1]]; }), [60, 110], [-60, 110]]]), rose = [[0, -34], ...wheel(15, 8, 0, 0, -34), ...wheel(29, 16, 0.5, 0, -34), ...wheel(42, 16, 0, 0, -34)].filter((p) => p[1] < 10), low = [];
  for (let j = 0; j < 9; j++) for (let i = -4; i <= 4; i++) { const x = (i + (j % 2) / 2) * 15; if (Math.abs(x) < 59) low.push([x, 17 + j * 11.4]); }
  return design('Church window', r, [...rose, ...low, [0, -88]], 120, { gap: 2, rim: 3, round: 12, look: 'pieces', colours: 13, frame: '#15161b' });
};

D.panel = () => {
  const holes = [[-93, -44], [93, -44], [-93, 44], [93, 44]].map(([x, y]) => ring(x, y, 2.2, 2.2, 32)), r = shape([box(-100, -51, 200, 102, 5)], holes), bolts = [[-93, -44], [93, -44], [-93, 44], [93, 44]];
  return design('Side panel', r, fill(r, 95, { keep: [], size: (p) => 5 + 8 * Math.exp(-((p[0] / 60) ** 2 + (p[1] / 34) ** 2)), seed: 9 }).filter((p) => bolts.every((b) => Math.hypot(b[0] - p[0], b[1] - p[1]) > 9)), 200, { gap: 3, rim: 4, round: 60, look: 'frame', tint: '#eef2f4', frame: '#30363d' });
};

D.roadster = () => {
  const body = S([[-108, 8], [-104, -8], [-78, -17], [-40, -21], [-18, -40], [8, -46], [40, -42], [70, -22], [98, -20], [107, -8], [106, 10], [98, 17, 1], [84, 17, 1], [80, 2], [66, -4], [52, 2], [48, 17, 1], [-46, 17, 1], [-50, 2], [-64, -4], [-78, 2], [-82, 17, 1], [-100, 16]]), glass = S([[-26, -21, 1], [-12, -36], [6, -40], [8, -21, 1]], 8), rear = S([[13, -21, 1], [12, -40], [36, -37], [56, -21, 1]], 8), wheels = [-64, 66].map((x) => ring(x, 15, 14.5, 14.5, 60)), r = shape([body, ...wheels], [glass, rear, ring(-64, 15, 3, 3, 24), ring(66, 15, 3, 3, 24)]);
  const w = [-64, 66].flatMap((x) => [...wheel(9, 9, 0, x, 15)]);
  return design('Roadster', r, fill(r, w.length + 125, { keep: w, size: near([body, glass, rear], 2.6, 9), seed: 4 }), 210, { gap: 1.4, rim: 1.2, round: 45, look: 'pieces', tint: '#d9483b', frame: '#1f2226' });
};

D.skull = () => {
  const r = shape([mirror([[0, -84], [34, -78], [58, -52], [62, -18], [52, 10], [44, 22], [34, 28], [31, 50], [28, 66], [14, 72], [0, 72]])], [...both(S([[14, -12], [28, -20], [42, -12], [42, 6], [28, 13], [15, 6]])), S([[0, 12], [6, 24], [8, 33], [0, 31], [-8, 33], [-6, 24]]), ...[-18, -9, 0, 9, 18].map((x) => limb([[x, 50], [x, 58], [x, 68]], 1.6, 1.6))]);
  return design('Skull', r, twin(fill(r, 260, { size: near(r, 2.2, 14), seed: 6 })), 120, { gap: 1.5, rim: 1.3, round: 65, look: 'pieces', tint: '#efe6d2', frame: '#241c2e' });
};

D.guitar = () => {
  const body = mirror([[0, -44], [20, -46], [36, -32], [35, -10], [28, 4], [34, 20], [48, 40], [47, 66], [28, 84], [0, 87]]), r = shape([body, box(-5, -130, 10, 90), S([[-6, -128], [-9, -140], [-9, -158], [-4, -163], [4, -163], [9, -158], [9, -140], [6, -128]])], [ring(0, -4, 11, 11, 60), box(-15, 47, 30, 3.4, 1.6)]), neck = Array.from({ length: 12 }, (_, i) => [0, -122 + i * 6.6]);
  return design('Guitar', r, [...neck, [-4, -136], [4, -136], [-4, -146], [4, -146], [-4, -156], [4, -156], ...wheel(16, 14, 0.5, 0, -4), ...twin(fill([body], 170, { size: near([body], 2.6, 12), seed: 3 })).filter((p) => Math.hypot(p[0], p[1] + 4) > 21)], 100, { gap: 1.2, rim: 1.2, round: 60, look: 'pieces', tint: '#d58a3f', frame: '#2c170d' });
};

D.earrings = () => {
  const drop = S([[0, -40, 1], [9, -20], [18, 4], [17, 22], [0, 34], [-17, 22], [-18, 4], [-9, -20]]).map(([x, y]) => [x + 24, y]), loop = ring(24, -41, 5, 5, 40), one = shape([drop, loop], [ring(24, -41, 2.6, 2.6, 30)]), p = fill([drop], 58, { size: (q) => 2 + 5 * Math.max(0, (q[1] + 36) / 70), seed: 8 });
  return design('Earrings', [...one, ...one.map(flip)], [...p, ...p.map(([x, y]) => [-x, y])], 50, { gap: 0.9, rim: 0.9, round: 90, look: 'frame', tint: '#ffffff', frame: '#b98a2f' });
};
export default D;
