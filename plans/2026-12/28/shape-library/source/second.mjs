// Second version of the kept designs: the same outlines, with cells that follow them.
import D from './shapes.mjs';
import { follow } from './follow.mjs';
import { ring, inside, edge, PI } from './kit.mjs';
import { check, region } from '../../../../../../voronoi/app/design.js';

// works in mm with the axis of the shape at x = 0
const again = (key, o, set = {}) => () => {
  const raw = D[key](), d = check(raw), ax = o.axis ?? d.w / 2, rings = region(d).map((r) => r.map(([x, y]) => [x - ax, y])), old = d.pts.map(([u, v]) => [u * d.w - ax, v * d.h]);
  const extra = o.extra ? o.extra(d, old, rings) : {}, keep = extra.keep || [], pts = [...keep.map((p) => p.slice(0, 2)), ...(extra.add || []), ...follow([...rings, ...(extra.cut || [])], { mirror: true, ...o, ...extra, keep })];
  return { ...raw, count: pts.length, pts: pts.map(([x, y]) => [+((x + ax) / d.w).toFixed(4), +(y / d.h).toFixed(4)]), ...set };
};
const hole = (x, y, r) => ring(x, y, r, r, 24).reverse();
export default {
  butterfly: again('butterfly', { size: 8, grow: 1.6 }),
  dragonfly: again('dragonfly', { size: 4.6, grow: 1.35, extra: (d, old) => ({ keep: old.filter((p) => Math.abs(p[0]) < 0.5).map((p) => [...p, 7]), where: (p) => Math.abs(p[0]) > 7.5 }) }),
  turtle: again('turtle', { size: 5, extra: (d, old, rings) => { const k = 150 / 188, shell = (p) => ((p[0]) / (46 * k)) ** 2 + ((p[1] - (78 * k + 1.5 * k)) / (55 * k)) ** 2 < 1; return { keep: old.filter(shell).map((p) => [...p, 9]), where: (p) => !shell(p) }; } }),
  owl: again('owl', { size: 7 }),
  cat: again('cat', { size: 6.5, mirror: false }),
  stag: again('stag', { size: 7 }),
  whale: again('whale', { size: 8, mirror: false }),
  fish: again('fish', { size: 7, mirror: false }),
  tree: again('tree', { size: 7, rows: 5, extra: (d, old) => ({ keep: old.filter((p) => p[1] > 142).map((p) => [...p, 12]), where: (p) => p[1] < 137 }) }),
  eye: again('eye', { size: 8, mirror: false, extra: (d, old) => { const iris = (p) => Math.hypot(p[0], p[1] - 49) < 41; return { keep: old.filter(iris).map((p) => [...p, 6]), where: (p) => Math.hypot(p[0], p[1] - 49) > 44 }; } }),
  lamp: again('lamp', { size: 12, grow: 1.35 }),
  vase: again('vase', { size: 7 }),
  fan: again('fan', { size: 10, extra: (d, old) => ({ keep: old.filter((p) => p[1] > 178).map((p) => [...p, 16]), where: (p) => p[1] < 176 }) }),
  clock: again('clock', { size: 13, grow: 1.2, extra: (d) => { const h = Array.from({ length: 12 }, (_, i) => [118 * Math.sin(PI * i / 6), 150 - 118 * Math.cos(PI * i / 6)]); return { add: h, cut: h.map(([x, y], i) => hole(x, y, i % 3 ? 19 : 25)) }; } }),
  moon: again('moon', { size: 6, mirror: false }),
  heart: again('heart', { size: 7 }),
  bauble: again('bauble', { size: 5 }),
  window: again('window', { size: 11, grow: 1.25 }),
  panel: again('panel', { size: 9 }),
  skull: again('skull', { size: 6 }),
  guitar: again('guitar', { size: 6, extra: (d, old) => ({ keep: old.filter((p) => p[1] < 116).map((p) => [...p, 7]), where: (p) => p[1] > 118 }) }),
  earrings: again('earrings', { size: 3.1, grow: 1.35 })
};
