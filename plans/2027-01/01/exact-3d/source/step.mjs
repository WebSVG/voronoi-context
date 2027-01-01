// A small writer for exact solids as STEP (AP214), without a CAD library. A trial, not editor code.
// Everything is made from shared corners and edges, so neighbours fit without any cutting or joining.
// Curves: lines and circles stay lines and circles. Any other curve is a smooth cubic spline through a formula.
const n = (v) => { const s = (Math.abs(v) < 1e-12 ? 0 : v).toFixed(9).replace(/0+$/, ''); return s; }, V = (p) => `(${p.map(n).join(',')})`, L = (l) => `(${l.map((i) => '#' + i).join(',')})`;
const sub = (a, b) => a.map((v, k) => v - b[k]), len = (a) => Math.hypot(...a), unit = (a) => { const l = len(a); return a.map((v) => v / l); };
/** places t with their multiplicity for a smooth cubic spline of k pieces */
const knots = (k) => [`(${[4, ...Array(k - 1).fill(2), 4].join(',')})`, `(${Array.from({ length: k + 1 }, (_, i) => n(i / k)).join(',')})`];
/** the corners of a smooth cubic spline through f(0..1), in k pieces */
export const spline = (f, k) => { const out = [], e = 1e-4, d = (t) => t < e ? f(0).map((v, i) => (-3 * v + 4 * f(e)[i] - f(2 * e)[i]) / (2 * e)) : t > 1 - e ? f(1).map((v, i) => (3 * v - 4 * f(1 - e)[i] + f(1 - 2 * e)[i]) / (2 * e)) : sub(f(t + e), f(t - e)).map((v) => v / (2 * e)); for (let i = 0; i <= k; i++) { const p = f(i / k), q = d(i / k).map((v) => v / 3 / k); if (i) out.push(sub(p, q)); if (!i || i < k) { if (!i) out.push(p); if (i < k) out.push(...(i ? [p.map((v, a) => v + q[a])] : [p.map((v, a) => v + q[a])])); } if (i === k) out.push(p); } return out; };
/** the fewest smooth pieces that stay within `close` mm of every curve in the list */
const fewest = (fs, close, most) => { for (let k = 1; k < most; k++) if (fs.every((f) => { const p = spline(f, k); for (let i = 0; i < k; i++) for (const t of [0.25, 0.5, 0.75]) { const u = 1 - t, q = piece(p, k, i), at = q[0].map((_, a) => u ** 3 * q[0][a] + 3 * u * u * t * q[1][a] + 3 * u * t * t * q[2][a] + t ** 3 * q[3][a]); if (len(sub(at, f((i + t) / k))) > close) return false; } return true; })) return k; return most; };
// the four corners of piece i. Inner corners are not written, because they lie in the middle of their neighbours
const piece = (p, k, i) => { const mid = (j) => j === 0 ? p[0] : j === k ? p[p.length - 1] : p[2 * j].map((v, a) => (v + p[2 * j + 1][a]) / 2); return [mid(i), p[2 * i + 1], p[2 * i + 2], mid(i + 1)]; };
export class Step {
  /** close: when given, curved lines and faces get only as many pieces as it takes to stay that near, in mm, and the same place is written once */
  constructor(name = 'voronoi', close = 0) { this.close = close; this.known = new Map(); this.name = name; this.o = []; this.pts = new Map(); this.edges = new Map(); this.faces = []; }
  add(s) { this.o.push(s); return this.o.length; }
  point(p) { if (!this.close) return this.add(`CARTESIAN_POINT('',${V(p)})`); const t = `(${p.map((v) => { const s = (Math.abs(v) < 5e-7 ? 0 : v).toFixed(5).replace(/0+$/, ''); return s; }).join(',')})`; if (!this.known.has(t)) this.known.set(t, this.add(`CARTESIAN_POINT('',${t})`)); return this.known.get(t); }
  dir(p) { return this.add(`DIRECTION('',${V(unit(p))})`); }
  axis(p, z, x) { return this.add(`AXIS2_PLACEMENT_3D('',#${this.point(p)},#${this.dir(z)},#${this.dir(x)})`); }
  /** corners closer than 0.00001 mm are one corner */
  vertex(p) { const k = p.map((v) => Math.round(v * 1e4)); for (let d = 0; d < 27; d++) { const q = this.pts.get([k[0] + d % 3 - 1, k[1] + (d / 3 | 0) % 3 - 1, k[2] + (d / 9 | 0) - 1].join()); if (q && len(sub(q.p, p)) < 1e-5) return q; } const q = { p, id: this.add(`VERTEX_POINT('',#${this.point(p)})`) }; this.pts.set(k.join(), q); return q; }
  /** an edge from a to b. curve: () => id. Given again, in either direction, it is the same edge. mid: a place on it, to tell two edges between the same corners apart */
  edge(a, b, mid, curve) { const A = this.vertex(a), B = this.vertex(b), list = this.edges.get(Math.min(A.id, B.id) + ',' + Math.max(A.id, B.id)) || []; let e = list.find((x) => len(sub(x.mid, mid)) < 1e-3); if (!e) { e = { a: A, b: B, mid, id: this.add(`EDGE_CURVE('',#${A.id},#${B.id},#${curve()},.T.)`), used: 0 }; list.push(e); this.edges.set(Math.min(A.id, B.id) + ',' + Math.max(A.id, B.id), list); } e.used++; return this.add(`ORIENTED_EDGE('',*,*,#${e.id},.${e.a === A ? 'T' : 'F'}.)`); }
  line(a, b) { return this.edge(a, b, a.map((v, k) => (v + b[k]) / 2), () => this.add(`LINE('',#${this.point(a)},#${this.add(`VECTOR('',#${this.dir(sub(b, a))},1.)`)})`)); }
  /** part of a circle around c, turning left around the axis z */
  arc(a, b, c, z, turn) { const r = len(sub(a, c)), x = unit(sub(a, c)), Z = turn > 0 ? z : z.map((v) => -v), y = [Z[1] * x[2] - Z[2] * x[1], Z[2] * x[0] - Z[0] * x[2], Z[0] * x[1] - Z[1] * x[0]], t = Math.abs(turn) / 2, mid = c.map((v, k) => v + r * (Math.cos(t) * x[k] + Math.sin(t) * y[k])); return this.edge(a, b, mid, () => this.add(`CIRCLE('',#${this.axis(c, Z, x)},${n(r)})`)); }
  /** any curve f(0..1) as k smooth pieces */
  curve(f, k) { if (this.close) k = fewest([f], this.close, k); return this.edge(f(0), f(1), f(0.5), () => { const [m, t] = knots(k); return this.add(`B_SPLINE_CURVE_WITH_KNOTS('',3,${L(spline(f, k).map((p) => this.point(p)))},.UNSPECIFIED.,.F.,.F.,${m},${t},.UNSPECIFIED.)`); }); }
  /** rings of oriented edges, the first one is the outside. same: the face looks where its surface looks */
  face(rings, surface, same = true) { this.faces.push(this.add(`ADVANCED_FACE('',${L(rings.map((r, i) => this.add(`${i ? 'FACE_BOUND' : 'FACE_OUTER_BOUND'}('',#${this.add(`EDGE_LOOP('',${L(r)})`)},.T.)`)))},#${surface},.${same ? 'T' : 'F'}.)`)); }
  plane(p, z, x) { return this.add(`PLANE('',#${this.axis(p, z, x)})`); }
  cylinder(p, z, x, r) { return this.add(`CYLINDRICAL_SURFACE('',#${this.axis(p, z, x)},${n(r)})`); }
  /** straight lines between two curves f and g, both in k pieces */
  ruled(f, g, k) { if (this.close) k = fewest([f, g], this.close, k); const a = spline(f, k), b = spline(g, k), [m, t] = knots(k); return this.add(`B_SPLINE_SURFACE_WITH_KNOTS('',3,1,(${a.map((p, i) => L([this.point(p), this.point(b[i])])).join(',')}),.UNSPECIFIED.,.F.,.F.,.F.,${m},(2,2),${t},(0.,1.),.UNSPECIFIED.)`); }
  /** the profile f(0..1) turned around the z axis */
  turned(f, k) { const [m, t] = knots(k), c = this.add(`B_SPLINE_CURVE_WITH_KNOTS('',3,${L(spline(f, k).map((p) => this.point(p)))},.UNSPECIFIED.,.F.,.F.,${m},${t},.UNSPECIFIED.)`); return this.add(`SURFACE_OF_REVOLUTION('',#${c},#${this.add(`AXIS1_PLACEMENT('',#${this.point([0, 0, 0])},#${this.dir([0, 0, 1])})`)})`); }
  sphere(c, z, x, r) { return this.add(`SPHERICAL_SURFACE('',#${this.axis(c, z, x)},${n(r)})`); }
  /** a cone that is r wide at p and opens along z by the half angle */
  cone(p, z, x, r, half) { return this.add(`CONICAL_SURFACE('',#${this.axis(p, z, x)},${n(r)},${n(half)})`); }
  /** any smooth surface f(0..1, 0..1) in k by l pieces */
  patch(f, k, l) { if (this.close) { const at = [0, 0.25, 0.5, 0.75, 1]; k = fewest(at.map((v) => (u) => f(u, v)), this.close, k); l = fewest(at.map((u) => (v) => f(u, v)), this.close, l); } const A = 2 * k + 2, B = 2 * l + 2, rows = spline((v) => spline((u) => f(u, v), k).flat(), l), [m, t] = knots(k), [o, w] = knots(l); return this.add(`B_SPLINE_SURFACE_WITH_KNOTS('',3,3,(${Array.from({ length: A }, (_, i) => L(Array.from({ length: B }, (_, j) => this.point(rows[j].slice(3 * i, 3 * i + 3))))).join(',')}),.UNSPECIFIED.,.F.,.F.,.F.,${m},${o},${t},${w},.UNSPECIFIED.)`); }
  /** every edge belongs to exactly two faces */
  open() { return [...this.edges.values()].flat().filter((e) => e.used !== 2).length; }
  text() {
    const s = this.add(`CLOSED_SHELL('',${L(this.faces)})`), b = this.add(`MANIFOLD_SOLID_BREP('',#${s})`), ax = this.axis([0, 0, 0], [0, 0, 1], [1, 0, 0]);
    const mm = this.add(`(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))`), rad = this.add(`(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))`), sr = this.add(`(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())`), un = this.add(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-04),#${mm},'distance_accuracy_value','')`);
    const ctx = this.add(`(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((#${un}))GLOBAL_UNIT_ASSIGNED_CONTEXT((#${mm},#${rad},#${sr}))REPRESENTATION_CONTEXT('',''))`), rep = this.add(`ADVANCED_BREP_SHAPE_REPRESENTATION('',(#${ax},#${b}),#${ctx})`);
    const app = this.add(`APPLICATION_CONTEXT('automotive design')`); this.add(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,#${app})`); const pc = this.add(`PRODUCT_CONTEXT('',#${app},'mechanical')`), p = this.add(`PRODUCT('${this.name}','${this.name}','',(#${pc}))`), pf = this.add(`PRODUCT_DEFINITION_FORMATION('','',#${p})`), dc = this.add(`PRODUCT_DEFINITION_CONTEXT('part definition',#${app},'design')`), pd = this.add(`PRODUCT_DEFINITION('design','',#${pf},#${dc})`), sh = this.add(`PRODUCT_DEFINITION_SHAPE('','',#${pd})`); this.add(`SHAPE_DEFINITION_REPRESENTATION(#${sh},#${rep})`);
    return `ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION((''),'2;1');\nFILE_NAME('${this.name}.step','2027-01-01T00:00:00',(''),(''),'','','');\nFILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));\nENDSEC;\nDATA;\n${this.o.map((t, i) => `#${i + 1}=${t};`).join('\n')}\nENDSEC;\nEND-ISO-10303-21;\n`;
  }
}
