// Turns an entry of the library into triangles, away from the page. Everything with cells comes from the editor: its engine, its core and its colours.
// Boxes and stands are put together from flat plates of the editor. The animals are the sketches of the plan "animal-collection".
import { build } from './3d/build.js';
import { check, edit, fromLibrary, linear, FLAT } from './app/design.js';
import { lookOf, TINTS } from './list.js';
import ANIMALS from './animals.js';

let drawings = null; const drawing = async (ref) => (await (drawings ||= fetch(new URL('library.json', import.meta.url)).then((r) => r.json())))[ref];
const darker = (c, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const mid = (ramp) => ramp[1];

// ---- many meshes as one ----
const join = (list) => {
  const n = list.reduce((s, m) => s + m.pos.length, 0), t = list.reduce((s, m) => s + m.idx.length, 0), out = { pos: new Float32Array(n), nor: new Int8Array(n / 3 * 4), col: new Float32Array(n), idx: new Uint32Array(t) }; let p = 0, q = 0;
  for (const m of list) { out.pos.set(m.pos, p); out.nor.set(m.nor, p / 3 * 4); out.col.set(m.col, p); for (let i = 0; i < m.idx.length; i++) out.idx[q + i] = m.idx[i] + p / 3; p += m.pos.length; q += m.idx.length; }
  let w = 0, h = 0; for (let i = 0; i < n; i += 3) { w = Math.max(w, Math.abs(out.pos[i]), Math.abs(out.pos[i + 1])); h = Math.max(h, out.pos[i + 2]); } out.size = { w: w * 2, h }; return out;
};
// to: a place for the plate. f([x, y, z]) moves a point, g a direction
const moved = (m, f, g) => { const pos = new Float32Array(m.pos.length), nor = new Int8Array(m.nor.length); for (let i = 0, k = 0; i < pos.length; i += 3, k += 4) { pos.set(f(m.pos[i], m.pos[i + 1], m.pos[i + 2]), i); nor.set(g(m.nor[k], m.nor[k + 1], m.nor[k + 2]), k); } return { ...m, pos, nor }; };
const solid = (tris, colour) => { const pos = [], nor = [], col = [], idx = [], c = linear(colour); for (const t of tris) { const [a, b, d] = t, u = b.map((v, i) => v - a[i]), v = d.map((w, i) => w - a[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; for (const p of t) { idx.push(idx.length); pos.push(...p); nor.push(...n.map((x) => x / l * 127), 0); col.push(...c); } } return { pos: new Float32Array(pos), nor: new Int8Array(nor), col: new Float32Array(col), idx: new Uint32Array(idx) }; };
const block = (x, y, z, w, d, h, colour) => { const p = (i) => [x + (i & 1 ? w : 0), y + (i & 2 ? d : 0), z + (i & 4 ? h : 0)], q = (a, b, c, e) => [[p(a), p(b), p(c)], [p(a), p(c), p(e)]]; return solid([...q(0, 2, 3, 1), ...q(4, 5, 7, 6), ...q(0, 1, 5, 4), ...q(2, 6, 7, 3), ...q(0, 4, 6, 2), ...q(1, 3, 7, 5)], colour); };
const rod = (x, y, z, r, h, colour, tip = r, high = 0) => { const n = 20, t = [], at = (i, R, Z) => [x + R * Math.cos(i / n * 2 * Math.PI), y + R * Math.sin(i / n * 2 * Math.PI), Z]; for (let i = 0; i < n; i++) { t.push([at(i, r, z), at(i + 1, r, z), at(i + 1, r, z + h)], [at(i, r, z), at(i + 1, r, z + h), at(i, r, z + h)], [at(i, r, z + h), at(i + 1, r, z + h), at(i + 1, tip, z + h + high)], [at(i, r, z + h), at(i + 1, tip, z + h + high), at(i, tip, z + h + high)], [at(i, tip, z + h + high), at(i + 1, tip, z + h + high), [x, y, z + h + high]]); } return solid(t, colour); };

// ---- a flat plate of the editor, w wide and h high, standing ----
const plates = new Map();
const plate = async (w, h, thick, look, ramp, cells, seed) => {
  const [kind, c] = look, key = [w, h, thick, kind, ramp[0], cells, seed].join(); if (plates.has(key)) return plates.get(key);
  const closed = ['pebbles', 'scales'].includes(kind), { dense, ...rest } = c, d = edit(check({ shape: 'rect', w, h, unit: 'mm', even: 4, round: 50, rim: closed ? 1.4 : 3, seed, palette: closed ? ramp : null, frame: closed ? darker(ramp[0], .8) : mid(ramp), look: closed ? 'both' : 'frame', ...rest, count: Math.max(3, Math.round(w * h / 100 * dense * cells * (Math.min(w, h) < 30 ? 1.4 : .62))) }), {}),
    made = (await build(edit(d, { solid: { object: 'flat', look: closed ? 'pebbles' : 'raised', amounts: { raised: thick, pebbles: 1.4 }, floor: closed ? thick - 1 : 0, high: 'level', mixed: 0 } }), false, 'small')).out;
  plates.set(key, made); if (plates.size > 60) plates.delete(plates.keys().next().value); return made;
};
// a wall from (x, y), along x or along y, its outside towards -1 or 1
const wall = async (x, y, z, w, h, along, out, thick, ...more) => { const m = await plate(w, h, thick, ...more); return along === 'x' ? moved(m, (a, b, c) => [x + w / 2 + (out < 0 ? a : -a), y + (out < 0 ? -c : c), z + h / 2 + b], (a, b, c) => [out < 0 ? a : -a, out < 0 ? -c : c, b, 0]) : moved(m, (a, b, c) => [x + (out > 0 ? c : -c), y + w / 2 + (out > 0 ? a : -a), z + h / 2 + b], (a, b, c) => [out > 0 ? c : -c, out > 0 ? a : -a, b, 0]); };
const box = async (o, look, ramp, v) => {
  const list = [], cells = (v.cells || 100) / 100, T = 2, tall = (v.h || 100) / 100, wide = (v.w || 100) / 100; let { u, rooms, crate, stand } = o;
  if (stand) {
    let [w, deep, back, lip, gw, gh, gt] = stand; w = Math.round(w * wide); gw *= wide; back = Math.round(back * tall); const a = 1.22, x0 = -w / 2, y0 = -deep * .28, c = Math.cos(a), s = Math.sin(a);
    const lean = (m, up) => moved(m, (p, q, r) => [p, y0 + up * s + (q + back / 2) * c - r * s, 3 + (q + back / 2) * s + r * c], (p, q, r) => [p, q * c - r * s, q * s + r * c, 0]);
    const base = await plate(w, deep, 3, look, ramp, cells, 3), rear = await plate(w, back, 3, look, ramp, cells, 5);
    list.push(moved(base, (p, q, r) => [p, q + y0 + deep / 2 - gt - 8, r], (p, q, r) => [p, q, r, 0]), lean(rear, 0), block(x0, y0 - gt - 7, 0, w, 3, lip, mid(ramp)), block(x0, y0 - gt - 7, 0, w, gt + 9, 3, mid(ramp)));
    const g = block(-gw / 2, -gh / 2, 0, gw, gh, gt, '#1b2126'), face = block(-gw / 2 + 3, -gh / 2 + 3, gt, gw - 6, gh - 6, .4, '#5b7f95'), put = (m) => moved(m, (p, q, r) => [p, y0 - 1 + (q + gh / 2) * c - (r + 3) * s, 4 + (q + gh / 2) * s + (r + 3) * c], (p, q, r) => [p, q * c - r * s, q * s + r * c, 0]); list.push(put(g), put(face));
    return join(list);
  }
  const inside = [];
  if (crate) { let [nx, ny, dia, len] = crate; nx = v.nx || nx; ny = v.ny || ny; u = dia + 2.2; rooms = [[0, 0, nx, ny, Math.round(len * .8)]]; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = (i + .5) * u, y = (j + .5) * u, c = (i + j) % 2 ? '#c98a3c' : '#2b3238'; inside.push(rod(x, y, 2, dia / 2, len * .72, '#2b3238'), rod(x, y, 2 + len * .72, dia / 2, len * .25, '#c98a3c'), rod(x, y, 2 + len * .97, dia * .19, len * .03, '#d9dee2')); } }
  else { u = Math.round(u * wide); rooms = rooms.map(([x, y, w, d, h]) => [x, y, w, d, Math.round(h * tall)]); }
  const W = Math.max(...rooms.map((r) => r[0] + r[2])), D = Math.max(...rooms.map((r) => r[1] + r[3])), room = (x, y) => rooms.find((r) => x >= r[0] && y >= r[1] && x < r[0] + r[2] && y < r[1] + r[3]);
  // each line of the grid gets one wall, as high as the higher room beside it. Pieces of the same height become one plate
  const lines = async (n, m, at, along) => { for (let j = 0; j <= m; j++) { let run = null; const end = async (i) => { if (run) list.push(await wall(...(along === 'x' ? [run.i * u - T / 2, j * u] : [j * u, run.i * u - T / 2]), 0, (i - run.i) * u + T, run.h, along, j === m ? 1 : -1, T, look, ramp, cells, 7 + j)); run = null; }; for (let i = 0; i < n; i++) { const a = at(i, j - 1), b = at(i, j), h = a === b ? 0 : Math.max(a?.[4] || 0, b?.[4] || 0); if (run && run.h !== h) await end(i); if (!run && h) run = { i, h }; } await end(n); } };
  await lines(W, D, (i, j) => room(i, j), 'x'); await lines(D, W, (i, j) => room(j, i), 'y');
  for (const [x, y, w, d] of rooms) list.push(block(x * u, y * u, 0, w * u, d * u, 2, darker(mid(ramp), .9)));
  if (o.pens) rooms.forEach(([x, y, w, d, h], k) => { for (let i = 0; i < w * 2; i++) inside.push(rod((x + (i + .5) / 2) * u, (y + d * (.35 + .3 * (i % 2))) * u, 2, 3.6, h + 22 + (i * 7 + k * 5) % 17, ['#e0663c', '#1b5e8c', '#f0c55a', '#3f8d5f', '#2b3238'][(i + k * 2) % 5], .6, 12)); });
  return join([...list, ...inside].map((m) => moved(m, (a, b, c) => [a - W * u / 2, b - D * u / 2, c], (a, b, c) => [a, b, c, 0])));
};

const animal = (e, [, c], ramp, v) => {
  const k = (x) => (v[x] || 100) / 100, m = ANIMALS.build(e.o.body.animal, { ...c, cell: (c.cell || 11) * k('cells'), style: { head: k('head'), round: k('round') }, res: 64 }), n = m.pos.length / 3, nor = new Int8Array(n * 4), col = new Float32Array(n * 3), idx = new Uint32Array(n);
  const inks = [ramp[1], e.o.body.animal === 'duck' || e.o.body.animal === 'penguin' || e.o.body.animal === 'owl' ? '#e5772e' : ramp[3], '#1d1420', darker(ramp[1], .8)].map(linear); let low = 1e9, w = 0, h = 0;
  for (let i = 0; i < n; i++) { idx[i] = i; const c = inks[Math.min(3, Math.round(m.kind[i * 2]))]; for (let j = 0; j < 3; j++) { nor[i * 4 + j] = m.nor[i * 3 + j] * 127; col[i * 3 + j] = c[j]; } low = Math.min(low, m.pos[i * 3 + 2]); }
  const x = (m.box[0][0] + m.box[1][0]) / 2; for (let i = 0; i < m.pos.length; i += 3) { m.pos[i] -= x; m.pos[i + 2] -= low; w = Math.max(w, Math.abs(m.pos[i]), Math.abs(m.pos[i + 1])); h = Math.max(h, m.pos[i + 2]); }
  return { pos: m.pos, nor, col, idx, size: { w: w * 2, h } };
};

/** e: an entry of the list. v: what the sliders say. tint: another colour. small: fewer triangles */
export const make = async (e, v = {}, tint = e.tint, small = false) => {
  const look = lookOf(e), [, c, s] = look, { ramp } = TINTS[tint], o = e.o, dark = darker(ramp[0], .62), what = small ? 'small' : 'shape';
  if (o.fam === 'box') return box(o.body, look, ramp, v);
  if (o.fam === 'animal') return animal(e, look, ramp, v);
  const base = { even: 4, round: 60, seed: 3 + o.i % 5 };
  if (o.fam === 'ball') return (await build(edit(check({ ...base, ...c, count: v.count || c.count }), { solid: { object: 'ball', dims: { ball: { w: v.w || o.body.w } }, tone: 'climb', ramp } }), false, what)).out;
  if (o.fam === 'turned') {
    const { object, dims: d0 } = o.body, d = { ...d0 }, k = v.w ? v.w / (d0.w || Math.max(d0.low, d0.top)) : 1; if (v.h) d.h = v.h; for (const x of ['w', 'neck', 'top', 'low', 'belly']) if (x in d) d[x] *= k; const closed = s.net !== 'open', tiny = d.w || Math.max(d.low, d.top);
    return (await build(edit(check({ ...base, ...c, count: v.count || Math.round(c.count * (tiny < 60 || d.h < 60 ? .6 : 1)), frame: closed ? dark : null }), { solid: { ...FLAT, object, wall: 1.8, ...s, inside: 'auto', dims: { [object]: d }, tone: 'climb', ramp } }), false, what)).out;
  }
  const b = o.body, size = (v.size || 100) / 100, cells = (v.cells || 100) / 100, deep = (v.deep || 100) / 100; let d;
  if (b.ref) { const raw = await drawing(b.ref); d = fromLibrary(raw, b.ref); if (cells !== 1) d = edit(d, { count: Math.max(3, Math.round(d.count * cells)) }); }
  else { const a = b.w * b.h / 100, n = Math.round(Math.min(110, Math.max(26, a / 2.6)) * cells); d = edit(check({ ...base, shape: b.shape, w: b.w, h: b.h, count: 3, gap: Math.sqrt(b.w * b.h / n) * .13, rim: Math.sqrt(b.w * b.h / n) * .16, look: 'both' }), { count: n }); }
  const wide = Math.max(d.w, d.h), open = s.floor === 0; if (c.skin) d = edit(d, { skin: c.skin }); if (size !== 1) d = edit(d, { w: d.w * size, h: d.h * size });
  const keep = b.ref && e.k === 1, amount = wide * ({ raised: .035, pebbles: .045, facets: .05, skyline: b.stand ? .04 : .09, hollows: .03 }[s.look]) * deep * size;
  d = edit(d, { look: open ? 'frame' : 'both', ...(keep ? {} : { palette: ramp, mix: null, parts: null, areas: null, frame: open ? ramp[1] : dark }) });
  const more = { object: 'flat', high: 'level', mixed: .15, ...s, floor: open ? 0 : Math.max(1.2, wide * .012), amounts: { [s.look]: amount }, stand: !!b.stand, form: b.form || 'flat', bent: (b.bent || 0) * size, edge: b.edge ? b.edge * size + (open ? 0 : amount) : 0, tone: 'own' };
  return (await build(edit(d, { solid: more }), false, what)).out;
};
/** from where it is looked at */
export const lookFrom = (o) => o.fam === 'turned' ? [-0.95, /bowl|dish|planter/i.test(o.t) ? .5 : .3] : o.fam === 'box' ? o.body.stand ? [-.4, .34] : [-.95, .62] : o.fam === 'animal' ? [-.85, .22] : o.fam === 'ball' ? [-.95, .35] : o.body.stand ? [-1.25, .16] : [-1.2, .8];
