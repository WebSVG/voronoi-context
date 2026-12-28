const UNIT = { mm: { k: 1, d: 0, s: 1 }, cm: { k: 10, d: 1, s: 0.1 }, in: { k: 25.4, d: 2, s: 0.05 } };
const PAL = ['#1F5F8B', '#E0A03A', '#5B8C5A', '#C65D3B', '#7A6C9D'];
const LIM = { w: [20, 1000], h: [20, 1000], count: [3, 200], even: [0, 10], gap: [0.4, 12], rim: [0, 20], round: [0, 100] };
const rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// outline as a convex polygon in millimetres, clockwise on screen
const outline = (shape, w, h) => {
  const p = [];
  if (shape === 'round') for (let i = 0; i < 64; i++) { const a = i / 64 * 2 * Math.PI; p.push([w / 2 + w / 2 * Math.cos(a), h / 2 + h / 2 * Math.sin(a)]); }
  else if (shape === 'arch') { const r = Math.min(h * 0.75, w / 2); for (let i = 0; i <= 32; i++) { const a = Math.PI + i / 32 * Math.PI; p.push([w / 2 + w / 2 * Math.cos(a), r + r * Math.sin(a)]); } p.push([w, h], [0, h]); }
  else if (shape === 'leaf') { for (let i = 0; i < 32; i++) { const t = i / 32; p.push([w * t, h / 2 - h / 2 * Math.sin(Math.PI * t)]); } for (let i = 0; i < 32; i++) { const t = 1 - i / 32; p.push([w * t, h / 2 + h / 2 * Math.sin(Math.PI * t)]); } }
  else p.push([0, 0], [w, 0], [w, h], [0, h]);
  return p;
};
// keep the part of a polygon where nx*x + ny*y <= c
const clip = (poly, nx, ny, c) => {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], da = nx * a[0] + ny * a[1] - c, db = nx * b[0] + ny * b[1] - c;
    if (da <= 0) out.push(a);
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
};
const clipTo = (poly, ol, inset) => {
  let p = poly;
  for (let i = 0; i < ol.length && p.length > 2; i++) { const a = ol[i], b = ol[(i + 1) % ol.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); if (l < 1e-6) continue; const nx = dy / l, ny = -dx / l; p = clip(p, nx, ny, nx * a[0] + ny * a[1] - inset); }
  return p;
};
const inside = (p, ol) => { for (let i = 0; i < ol.length; i++) { const a = ol[i], b = ol[(i + 1) % ol.length]; if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) < 0) return false; } return true; };
const cellsOf = (pts, base, gap) => pts.map((p, i) => {
  let c = base;
  for (let j = 0; j < pts.length && c.length > 2; j++) { if (j === i) continue; const q = pts[j], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); if (l < 1e-6) continue; const nx = dx / l, ny = dy / l; c = clip(c, nx, ny, nx * (p[0] + q[0]) / 2 + ny * (p[1] + q[1]) / 2 - gap / 2); }
  return c;
});
const area = (c) => { let s = 0; for (let i = 0; i < c.length; i++) { const a = c[i], b = c[(i + 1) % c.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s / 2); };
const centroid = (c) => { let x = 0, y = 0, s = 0; for (let i = 0; i < c.length; i++) { const a = c[i], b = c[(i + 1) % c.length], k = a[0] * b[1] - b[0] * a[1]; x += (a[0] + b[0]) * k; y += (a[1] + b[1]) * k; s += k; } return [x / (3 * s), y / (3 * s)]; };
const scatter = (s) => {
  const r = rng(s.seed * 7919), ol = outline(s.shape, s.w, s.h), pts = [], tries = 1 + s.even * 3;
  const size = ([x, y]) => { const u = x / s.w, v = y / s.h, d = Math.min(1, Math.hypot(u - 0.5, v - 0.5) * 2); return s.density === 'side' ? 0.45 + 1.3 * u : s.density === 'centre' ? 0.45 + 1.3 * d : s.density === 'edge' ? 1.6 - 1.15 * d : 1; };
  while (pts.length < s.count) {
    let best = null, bd = -1;
    for (let t = 0; t < tries; t++) { let p, g = 0; do { p = [r() * s.w, r() * s.h]; } while (!inside(p, ol) && ++g < 60); let d = 1e9; for (const q of pts) d = Math.min(d, Math.hypot(q[0] - p[0], q[1] - p[1])); d /= size(p); if (d > bd) { bd = d; best = p; } }
    pts.push(best);
  }
  let out = pts;
  for (let k = 0; k < Math.floor(s.even / (s.density === 'even' ? 2 : 5)); k++) out = cellsOf(out, ol, 0).map((c, i) => c.length > 2 && area(c) > 1e-6 ? centroid(c) : out[i]);
  return out.map(([x, y]) => [x / s.w, y / s.h]);
};
const n2 = (v) => Math.round(v * 100) / 100;
const lines = (c) => c.length > 2 ? 'M' + c.map((p) => n2(p[0]) + ' ' + n2(p[1])).join('L') + 'Z' : '';
const soft = (c, r) => {
  if (c.length < 3) return '';
  if (r <= 0) return lines(c);
  let d = '';
  c.forEach((v, i) => { const a = c[(i + c.length - 1) % c.length], b = c[(i + 1) % c.length], k = r / 200, p = [v[0] + (a[0] - v[0]) * k, v[1] + (a[1] - v[1]) * k], q = [v[0] + (b[0] - v[0]) * k, v[1] + (b[1] - v[1]) * k]; d += (i ? 'L' : 'M') + n2(p[0]) + ' ' + n2(p[1]) + 'Q' + n2(v[0]) + ' ' + n2(v[1]) + ' ' + n2(q[0]) + ' ' + n2(q[1]); });
  return d + 'Z';
};
const drawing = (s) => {
  const ol = outline(s.shape, s.w, s.h), base = clipTo(ol, ol, s.rim);
  const paths = base.length > 2 ? cellsOf(s.pts.map(([u, v]) => [u * s.w, v * s.h]), base, s.gap).filter((c) => c.length > 2 && area(c) > 1).map((c) => soft(c, s.round)) : [];
  return { edge: lines(ol), cells: paths };
};
class Component extends DCLogic {
  constructor(p) { super(p); const s = { w: 200, h: 120, unit: 'mm', shape: 'rect', count: 60, even: 6, density: 'even', gap: 3, rim: 4, round: 60, look: 'frame', points: false, seed: 4, tool: 'move' }; s.pts = scatter(s); this.state = { ...s, view: null, draft: null, note: '', open: 'cells', sel: -1 }; this.past = []; this.future = []; this.memo = {}; }
  componentDidMount() { this.onSize = () => this.forceUpdate(); window.addEventListener('resize', this.onSize); this.forceUpdate(); }
  componentWillUnmount() { window.removeEventListener('resize', this.onSize); }
  snap() { const { w, h, unit, shape, count, even, density, gap, rim, round, look, points, seed, pts } = this.state; return { w, h, unit, shape, count, even, density, gap, rim, round, look, points, seed, pts }; }
  change(key, patch, extra) {
    const now = Date.now(); if (key !== this.lastKey || now - this.lastAt > 700) { this.past.push(this.snap()); if (this.past.length > 60) this.past.shift(); }
    this.lastKey = key; this.lastAt = now; this.future = [];
    const next = { ...this.snap(), ...patch };
    if (['shape', 'count', 'even', 'density', 'seed'].some((k) => k in patch) && !patch.pts) patch = { ...patch, pts: scatter(next) };
    this.setState({ note: '', ...patch, ...extra });
  }
  step(from, to) { if (!from.length) return; to.push(this.snap()); this.lastKey = null; this.setState({ ...from.pop(), note: '' }); }
  drawn(id, s) { const k = JSON.stringify([s.w, s.h, s.shape, s.gap, s.rim, s.round, s.pts]); const m = this.memo[id]; if (m && m.k === k) return m.v; const v = drawing(s); this.memo[id] = { k, v }; return v; }
  at(e) { const p = this.svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(this.svg.getScreenCTM().inverse()); return [q.x, q.y]; }
  renderVals() {
    const s = this.state, U = UNIT[s.unit], M = this.margin, box = this.svg ? this.svg.getBoundingClientRect() : { width: 900, height: 640 };
    const bw = Math.max(200, box.width), bh = Math.max(160, box.height);
    const fit = Math.max(s.w / (bw - M[0] - M[2]), s.h / (bh - M[1] - M[3]));
    const V = s.view || { u: fit, x: -M[0] * fit - ((bw - M[0] - M[2]) * fit - s.w) / 2, y: -M[1] * fit - ((bh - M[1] - M[3]) * fit - s.h) / 2 }, u = V.u;
    const px = (x) => (x - V.x) / u, py = (y) => (y - V.y) / u;
    const show = (mm) => (mm / U.k).toFixed(U.d), sgap = (mm) => (mm / U.k).toFixed(U.d + 1);
    const d = this.drawn('main', s), dots = s.pts.map(([a, b]) => [a * s.w, b * s.h]);
    const v = { svgRef: this.setSvg = this.setSvg || ((el) => { this.svg = el; }), view: [V.x, V.y, bw * u, bh * u].map(n2).join(' ') };
    v.mat = s.look === 'frame' ? d.edge + d.cells.join('') : '';
    v.edge = s.look === 'frame' ? '' : d.edge;
    v.line = s.look === 'lines' ? d.cells.join('') : '';
    PAL.forEach((c, i) => { v['c' + i] = s.look === 'pieces' ? d.cells.filter((_, j) => j % PAL.length === i).join('') : ''; });
    const pointsOn = s.points || this.alwaysPoints || s.tool !== 'move';
    v.dots = pointsOn ? dots.map((p) => 'M' + n2(p[0]) + ' ' + n2(p[1]) + 'h0').join('') : '';
    v.dimW = `M0 ${-16 * u}H${s.w}M0 ${-22 * u}V${-10 * u}M${s.w} ${-22 * u}V${-10 * u}`;
    v.dimH = `M${-16 * u} 0V${s.h}M${-22 * u} 0H${-10 * u}M${-22 * u} ${s.h}H${-10 * u}`;
    v.fs = 13 * u; v.wx = s.w / 2; v.wy = -26 * u; v.hx = -26 * u; v.hy = s.h / 2; v.hr = `rotate(-90 ${v.hx} ${v.hy})`;
    v.wLab = show(s.w) + ' ' + s.unit; v.hLab = show(s.h) + ' ' + s.unit;
    const k = 6 * u; v.kr = 7 * u; v.kw = 2 * k; v.ex = s.w + 14 * u; v.ey = s.h / 2; v.sx = s.w / 2; v.sy = s.h + 14 * u; v.cx = s.w + 14 * u; v.cy = s.h + 14 * u;
    v.wLeft = Math.round(px(s.w / 2)) + 'px'; v.wTop = Math.round(py(0) - 16) + 'px'; v.hLeft = Math.round(px(0) - 16) + 'px'; v.hTop = Math.round(py(s.h / 2)) + 'px';
    // sliders and typed values share one path
    const field = (key, toText, k2) => {
      const lim = LIM[key], put = (x) => { if (!Number.isFinite(x)) return; x = Math.min(lim[1], Math.max(lim[0], x)); this.change(key, { [key]: x }); };
      v[key] = s[key]; v[key + 'Txt'] = s.draft && s.draft.key === key ? s.draft.text : toText(s[key]);
      v[key + 'Slide'] = (e) => put(parseFloat(e.target.value));
      v[key + 'Type'] = (e) => { const t = e.target.value; const x = parseFloat(t.replace(',', '.')) * k2; this.setState({ draft: { key, text: t } }); if (Number.isFinite(x) && x >= lim[0] && x <= lim[1]) put(key === 'count' || key === 'even' || key === 'round' ? Math.round(x) : x); };
    };
    field('w', show, U.k); field('h', show, U.k); field('gap', sgap, U.k); field('rim', sgap, U.k);
    field('count', String, 1); field('even', String, 1); field('round', String, 1);
    v.settle = () => this.setState({ draft: null });
    v.enter = (e) => { if (e.key === 'Enter') e.target.blur(); };
    const pick = (key, names) => names.forEach((n) => { v[key + '_' + n] = s[key] === n; v['set_' + key + '_' + n] = () => key === 'tool' ? this.setState({ tool: n }) : this.change(key, { [key]: n }); });
    pick('unit', ['mm', 'cm', 'in']); pick('shape', ['rect', 'round', 'arch', 'leaf']); pick('density', ['even', 'side', 'centre', 'edge']); pick('look', ['frame', 'pieces', 'lines']); pick('tool', ['move', 'add', 'remove']);
    ['size', 'shape', 'cells', 'finish', 'save'].forEach((n) => { v['open_' + n] = s.open === n; v['tog_' + n] = () => this.setState({ open: s.open === n ? '' : n }); });
    v.points = s.points; v.setPoints = () => this.change('points', { points: !s.points });
    v.unit = s.unit; v.undo = () => this.step(this.past, this.future); v.redo = () => this.step(this.future, this.past); v.noUndo = !this.past.length; v.noRedo = !this.future.length;
    v.shuffle = () => this.change('seed' + s.seed, { seed: s.seed + 1 });
    v.file = `voronoi-${show(s.w)}x${show(s.h)}${s.unit}`;
    const say = (t) => () => this.setState({ note: t });
    v.saveSvg = say(`Mock-up: the real editor saves ${v.file}.svg here.`); v.saveDxf = say(`Mock-up: the real editor saves ${v.file}.dxf here.`);
    v.share = say('Mock-up: the real editor copies a link that reopens this exact pattern.'); v.imp = say('Mock-up: the real editor opens your own SVG outline here.'); v.img = say('Mock-up: dark areas of your picture would get smaller cells.');
    v.note = s.note; v.hasNote = !!s.note; v.shut = () => this.setState({ note: '' });
    v.shapeName = { rect: 'Rectangle', round: 'Round', arch: 'Arch', leaf: 'Leaf' }[s.shape]; v.gapLab = sgap(s.gap) + ' ' + s.unit; v.lookName = { frame: 'Frame', pieces: 'Pieces', lines: 'Lines' }[s.look];
    // drawing: resize from the handles, edit points on the pattern
    const grab = (axis) => (e) => { e.stopPropagation(); e.preventDefault(); this.svg.setPointerCapture(e.pointerId); this.drag = { axis, from: this.at(e), w: s.w, h: s.h }; this.setState({ view: V }); };
    v.grabE = grab('x'); v.grabS = grab('y'); v.grabC = grab('xy');
    const near = (p, r) => { let bi = -1, bd = r * u; dots.forEach((q, i) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < bd) { bd = l; bi = i; } }); return bi; };
    const setPts = (key, pts) => { this.change(key, { pts, count: pts.length }); };
    const add = (p) => { if (s.pts.length < 200) setPts('pt' + Date.now(), [...s.pts, [p[0] / s.w, p[1] / s.h]]); };
    const drop = (i) => { if (s.pts.length > 3) setPts('pt' + Date.now(), s.pts.filter((_, j) => j !== i)); };
    v.down = (e) => {
      const p = this.at(e); if (!inside(p, outline(s.shape, s.w, s.h))) return;
      if (this.modeless) { const i = near(p, 12); if (i >= 0) { this.svg.setPointerCapture(e.pointerId); this.drag = { point: i, from: p, moved: false }; this.setState({ view: V }); } else add(p); return; }
      if (s.tool === 'add') return add(p);
      const i = near(p, 1e4); if (i < 0) return;
      if (s.tool === 'remove') return drop(i);
      this.svg.setPointerCapture(e.pointerId); this.drag = { point: i, from: p, moved: true }; this.setState({ view: V });
    };
    v.move = (e) => {
      const g = this.drag; if (!g) return; const p = this.at(e);
      if (g.axis) { const r = (x, k) => Math.min(LIM.w[1], Math.max(LIM.w[0], Math.round(x / k) * k)), st = U.k * U.s; const patch = {}; if (g.axis !== 'y') patch.w = r(g.w + p[0] - g.from[0], st); if (g.axis !== 'x') patch.h = r(g.h + p[1] - g.from[1], st); this.change('drag', patch); return; }
      if (!g.moved && Math.hypot(p[0] - g.from[0], p[1] - g.from[1]) < 3 * u) return; g.moved = true;
      if (inside(p, outline(s.shape, s.w, s.h))) this.change('pt', { pts: s.pts.map((q, i) => i === g.point ? [p[0] / s.w, p[1] / s.h] : q) });
    };
    v.up = () => { const g = this.drag; if (!g) return; this.drag = null; this.lastKey = null; this.setState({ view: null }); if (g.point >= 0 && !g.moved && this.modeless) drop(g.point); };
    if (this.ideas) this.ideas(v, s);
    return v;
  }
}
