// What is measured on each object, in mm. A place is [x, z]: x from the middle axis to the right, z up from the ground.
import { OBJECTS, bodyOf } from './app/objects.js';
const s3 = (x) => x * x * (3 - 2 * x), radius = (kind, t, [a, b, c]) => kind === 1 ? (t < c ? a + (1 - a) * s3(t / c) : 1 + (b - 1) * s3((t - c) / (1 - c))) : a + (b - a) * t + c * 4 * t * (1 - t);
export const WALL = [['wall', 'Thickness', 0.8, 5, 1.6, 'mm', 0.1], ['twin', 'Depth', 0, 30, 0, 'mm', 0.5]];
export const settings = (o) => [...OBJECTS[o].dims, ...(o === 'ball' ? [] : WALL)];
/** the outline to the right of the axis, outside and inside; thick: the whole wall, floor: the floor of a vase */
export const outline = (o, m) => {
  const [w, h, form] = bodyOf(o, m), n = 72;
  if (o === 'ball') { const arc = (r) => Array.from({ length: n + 1 }, (_, i) => [r * Math.sin(Math.PI * i / n), w / 2 - r * Math.cos(Math.PI * i / n)]); return { w, h, out: arc(w / 2), inn: arc(w / 2 - m.skin), thick: m.skin }; }
  const { kind, open } = OBJECTS[o], r = (z) => w / 2 * radius(kind, Math.min(1, Math.max(0, z / h)), form), thick = m.twin ? 2 * m.wall + m.twin : m.wall, base = open ? 0 : Math.max(m.wall, 1.2);
  const out = Array.from({ length: n + 1 }, (_, i) => [r(h * i / n), h * i / n]), inn = Array.from({ length: n + 1 }, (_, i) => { const z = base + (h - base) * i / n, e = h / 400, k = (r(z + e) - r(z - e)) / (2 * e); return [Math.max(0.5, r(z) - thick * Math.hypot(1, k)), z]; });
  return { w, h, out, inn, thick, r, base };
};
/** the measures: from, to: its line. side: how far outside, in lines. at: a level plane there, otherwise upright. hold: the dot that changes it, and by what */
export const measures = (o, m) => {
  const { w, h, r } = outline(o, m);
  if (o === 'ball') return { w: { a: [-w / 2, h / 2], b: [w / 2, h / 2], at: h / 2, hold: [[w / 2, h / 2], (x) => ({ w: 2 * x })] }, skin: { lens: [w / 2 * Math.sin(2.1), h / 2 - w / 2 * Math.cos(2.1)] } };
  const tall = { a: [-w / 2, 0], b: [-w / 2, h], off: [-1, 0], from: [[-r(0), 0], [-r(h), h]] }, thin = { wall: { lens: [r(h * 0.72), h * 0.72] }, twin: { lens: [r(h * 0.72), h * 0.72] } };
  if (o === 'vase') { const z = h * m.at / 100; return { h: { ...tall, hold: [[0, h], (x, y) => ({ h: y })] }, w: { a: [-w / 2, z], b: [w / 2, z], at: z, hold: [[w / 2, z], (x, y) => ({ w: 2 * x, at: y / h * 100 })] }, at: { a: [w / 2, 0], b: [w / 2, z], off: [1, 0], from: [[r(0), 0], [w / 2, z]], hold: null }, neck: { a: [-m.neck / 2, h], b: [m.neck / 2, h], off: [0, 1], at: h, hold: [[m.neck / 2, h], (x) => ({ neck: 2 * x })] }, ...thin }; }
  const mid = (m.top + m.low) / 4; return { h: { ...tall, hold: [[0, h], (x, y) => ({ h: y })] }, top: { a: [-m.top / 2, h], b: [m.top / 2, h], off: [0, 1], at: h, hold: [[m.top / 2, h], (x) => ({ top: 2 * x })] }, low: { a: [-m.low / 2, 0], b: [m.low / 2, 0], off: [0, -1], at: 0, hold: [[m.low / 2, 0], (x) => ({ low: 2 * x })] }, belly: { a: [mid, h / 2], b: [mid + m.belly, h / 2], hold: [[mid + m.belly, h / 2], (x) => ({ belly: x - mid })] }, ...thin };
};
