// The heavy step of every 3D idea, four times the same: for each point of a grid, the distance to the nearest
// and the second nearest cell border. As in kit.js, as tighter JavaScript, as WebAssembly, and as WebAssembly with SIMD (4 numbers at once).
// The WebAssembly is written by the small assembler below, so nothing has to be installed. A compiler for C++ or Rust would give about the same code.
const u = (n) => { const o = []; do { let b = n & 127; n >>>= 7; if (n) b |= 128; o.push(b); } while (n); return o; }, s = (n) => { const o = []; for (;;) { const b = n & 127; n >>= 7; if ((n === 0 && !(b & 64)) || (n === -1 && b & 64)) { o.push(b); return o; } o.push(b | 128); } };
const f32 = (v) => [...new Uint8Array(new Float32Array([v]).buffer)], vec = (a) => [...u(a.length), ...a.flat()], str = (t) => [...u(t.length), ...new TextEncoder().encode(t)];
const OP = { 'i32.lt': 0x48, 'i32.eq': 0x46, 'i32.add': 0x6a, 'i32.mul': 0x6c, 'i32.shl': 0x74, 'f32.lt': 0x5d, 'f32.add': 0x92, 'f32.sub': 0x93, 'f32.mul': 0x94, 'f32.div': 0x95, 'f32.min': 0x96, 'f32.max': 0x97, 'f32.sqrt': 0x91, 'f32.of': 0xb2 };
const V = { 'v.splat': 19, 'v.add': 228, 'v.sub': 229, 'v.mul': 230, 'v.div': 231, 'v.sqrt': 227, 'v.pmin': 234, 'v.pmax': 235 }, TY = { i32: 0x7f, f32: 0x7d, v128: 0x7b };
const assemble = (params, locals, body) => {
  const names = [...params, ...locals].map(([n]) => n), L = (n) => { const i = names.indexOf(n); if (i < 0) throw Error('no ' + n); return u(i); };
  const c = (e) => {
    if (typeof e === 'string') return [0x20, ...L(e)]; if (Number.isInteger(e)) return [0x41, ...s(e)]; const [op, ...a] = e;
    if (op === 'f') return [0x43, ...f32(a[0])]; if (op === 'set') return [...c(a[1]), 0x21, ...L(a[0])]; if (op === 'do') return a.flatMap(c);
    if (op === 'for') return [...c(['set', a[0], 0]), 0x03, 0x40, ...a.slice(2).flatMap(c), ...c(['i32.add', a[0], a[1][1]]), 0x22, ...L(a[0]), ...c(a[1][0]), OP['i32.lt'], 0x0d, 0, 0x0b];
    if (op === 'if') return [...c(a[0]), 0x04, 0x40, ...a.slice(1).flatMap(c), 0x0b]; if (op === 'f32.load') return [...c(a[0]), 0x2a, 2, ...u(a[1])]; if (op === 'f32.store') return [...c(a[0]), ...c(a[2]), 0x38, 2, ...u(a[1])];
    if (op === 'v.load') return [...c(a[0]), 0xfd, 0, 4, ...u(a[1])]; if (op === 'v.store') return [...c(a[0]), ...c(a[2]), 0xfd, ...u(11), 4, ...u(a[1])]; if (op === 'v.lane') return [...c(a[0]), 0xfd, ...u(31), a[1]];
    const args = a.flatMap(c); if (op in V) return [...args, 0xfd, ...u(V[op])]; if (op in OP) return [...args, OP[op]]; throw Error(op);
  };
  const code = [...vec(locals.map(([, t]) => [1, TY[t]])), ...c(body), 0x0b], sec = (id, b) => [id, ...u(b.length), ...b];
  return new Uint8Array([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0, ...sec(1, vec([[0x60, ...vec(params.map(([, t]) => [TY[t]])), 0]])), ...sec(3, vec([[0]])), ...sec(5, [1, 0, ...u(64)]), ...sec(7, vec([[...str('run'), 0, 0], [...str('mem'), 2, 0]])), ...sec(10, vec([[...u(code.length), ...code]]))]);
};
// memory: seeds x at 0, y at 16 k, z at 32 k, squared distances at 48 k, results (b, c) from 64 k
const X = 0, Y = 16384, Z = 32768, D = 49152, OUT = 65536;
const params = [['nx', 'i32'], ['ny', 'i32'], ['nz', 'i32'], ['m', 'i32'], ['ox', 'f32'], ['oy', 'f32'], ['oz', 'f32'], ['h', 'f32']], ints = ['i', 'j', 'k', 'q', 'o', 'best', 'o1'].map((n) => [n, 'i32']);
const at = (o, i) => ['f32.add', o, ['f32.mul', 'h', ['f32.of', i]]], sq = (a) => ['f32.mul', a, a], step = (n, by) => [n, by];
const loops = (...b) => ['do', ['set', 'o', 0], ['for', 'k', step('nz', 1), ['set', 'z', at('oz', 'k')], ['for', 'j', step('ny', 1), ['set', 'y', at('oy', 'j')], ['for', 'i', step('nx', 1), ['set', 'x', at('ox', 'i')], ...b, ['set', 'o', ['i32.add', 'o', 8]]]]]];
const sum3 = (p, a, b, c) => [p + '.add', [p + '.add', a, b], c];
const scalar = assemble(params, [...ints, ...['x', 'y', 'z', 'e', 'd', 'a', 'sx', 'sy', 'sz', 'v', 'b', 'c'].map((n) => [n, 'f32'])], loops(['set', 'e', ['f', 1e30]],
  ['for', 'q', step(['i32.shl', 'm', 2], 4), ['set', 'a', ['f32.sub', ['f32.load', 'q', X], 'x']], ['set', 'sy', ['f32.sub', ['f32.load', 'q', Y], 'y']], ['set', 'sz', ['f32.sub', ['f32.load', 'q', Z], 'z']], ['set', 'd', sum3('f32', sq('a'), sq('sy'), sq('sz'))], ['f32.store', 'q', D, 'd'], ['if', ['f32.lt', 'd', 'e'], ['set', 'e', 'd'], ['set', 'best', 'q']]],
  ['set', 'sx', ['f32.load', 'best', X]], ['set', 'sy', ['f32.load', 'best', Y]], ['set', 'sz', ['f32.load', 'best', Z]], ['set', 'b', ['f', 1e30]], ['set', 'c', ['f', 1e30]],
  ['for', 'q', step(['i32.shl', 'm', 2], 4), ['if', ['i32.eq', ['i32.eq', 'q', 'best'], 0], ['set', 'a', ['f32.sub', ['f32.load', 'q', X], 'sx']], ['set', 'd', ['f32.sub', ['f32.load', 'q', Y], 'sy']], ['set', 'v', ['f32.sub', ['f32.load', 'q', Z], 'sz']], ['set', 'v', ['f32.div', ['f32.sub', ['f32.load', 'q', D], 'e'], ['f32.mul', ['f', 2], ['f32.sqrt', sum3('f32', sq('a'), sq('d'), sq('v'))]]]], ['set', 'c', ['f32.min', 'c', ['f32.max', 'b', 'v']]], ['set', 'b', ['f32.min', 'b', 'v']]]],
  ['f32.store', 'o', OUT, 'b'], ['f32.store', 'o', OUT + 4, 'c']));
const vsq = (a) => ['v.mul', a, a], lanes = (r, B, C) => [0, 1, 2, 3].flatMap((n) => [['set', 'v', ['v.lane', B, n]], ['set', 'c', ['f32.min', ['f32.min', 'c', ['f32.max', 'b', 'v']], ['v.lane', C, n]]], ['set', 'b', ['f32.min', 'b', 'v']]]);
const simd = assemble(params, [...ints, ...['x', 'y', 'z', 'e', 'd', 'v', 'b', 'c'].map((n) => [n, 'f32']), ...['X', 'Y', 'Z', 'E', 'A', 'B', 'C', 'W', 'P'].map((n) => [n, 'v128'])], loops(['set', 'X', ['v.splat', 'x']], ['set', 'Y', ['v.splat', 'y']], ['set', 'Z', ['v.splat', 'z']],
  ['for', 'q', step(['i32.shl', 'm', 2], 16), ['set', 'A', ['v.sub', ['v.load', 'q', X], 'X']], ['set', 'B', ['v.sub', ['v.load', 'q', Y], 'Y']], ['set', 'C', ['v.sub', ['v.load', 'q', Z], 'Z']], ['v.store', 'q', D, sum3('v', vsq('A'), vsq('B'), vsq('C'))]],
  ['set', 'e', ['f', 1e30]], ['for', 'q', step(['i32.shl', 'm', 2], 4), ['set', 'd', ['f32.load', 'q', D]], ['if', ['f32.lt', 'd', 'e'], ['set', 'e', 'd'], ['set', 'best', 'q']]],
  ['set', 'X', ['v.splat', ['f32.load', 'best', X]]], ['set', 'Y', ['v.splat', ['f32.load', 'best', Y]]], ['set', 'Z', ['v.splat', ['f32.load', 'best', Z]]], ['set', 'E', ['v.splat', 'e']], ['set', 'P', ['v.splat', ['f', 1e30]]], ['set', 'W', 'P'],
  ['for', 'q', step(['i32.shl', 'm', 2], 16), ['set', 'A', ['v.sub', ['v.load', 'q', X], 'X']], ['set', 'B', ['v.sub', ['v.load', 'q', Y], 'Y']], ['set', 'C', ['v.sub', ['v.load', 'q', Z], 'Z']],
    ['set', 'A', ['v.div', ['v.sub', ['v.load', 'q', D], 'E'], ['v.mul', ['v.splat', ['f', 2]], ['v.sqrt', sum3('v', vsq('A'), vsq('B'), vsq('C'))]]]], ['set', 'W', ['v.pmin', 'W', ['v.pmax', 'A', 'P']]], ['set', 'P', ['v.pmin', 'P', 'A']]],
  ['set', 'b', ['f', 1e30]], ['set', 'c', ['f', 1e30]], ...lanes(0, 'P', 'W'), ['f32.store', 'o', OUT, 'b'], ['f32.store', 'o', OUT + 4, 'c']));

// the four versions, each run(block) -> [b, c, b, c ...]; a block is a small box of the grid with the seeds that matter there
const wasm = (bytes) => { const { run, mem } = new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports, F = new Float32Array(mem.buffer); return ({ n, o, h, list, pts }) => { const m = Math.ceil(list.length / 4) * 4; for (let i = 0; i < m; i++) { const p = i < list.length ? pts[list[i]] : [1e5 + i * 99, 1e5, 1e5]; F[i] = p[0]; F[4096 + i] = p[1]; F[8192 + i] = p[2]; } run(n[0], n[1], n[2], m, o[0], o[1], o[2], h); return F.subarray(16384, 16384 + n[0] * n[1] * n[2] * 2); }; };
const plain = ({ n, o, h, list, pts }) => { // written as in kit.js
  const out = new Float32Array(n[0] * n[1] * n[2] * 2); let w = 0; const { hypot } = Math;
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) { const x = o[0] + i * h, y = o[1] + j * h, z = o[2] + k * h; let a = 0, e = Infinity; for (const q of list) { const p = pts[q], d = (p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2; if (d < e) { e = d; a = q; } } const s0 = pts[a]; let b = Infinity, c = Infinity; for (const q of list) { if (q === a) continue; const p = pts[q], v = ((p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2 - e) / (2 * hypot(p[0] - s0[0], p[1] - s0[1], p[2] - s0[2])); if (v < b) { c = b; b = v; } else if (v < c) c = v; } out[w++] = b; out[w++] = c; }
  return out; };
const PX = new Float64Array(4096), PY = new Float64Array(4096), PZ = new Float64Array(4096), PD = new Float64Array(4096);
const tight = ({ n, o, h, list, pts }) => { const m = list.length, out = new Float32Array(n[0] * n[1] * n[2] * 2); for (let i = 0; i < m; i++) { const p = pts[list[i]]; PX[i] = p[0]; PY[i] = p[1]; PZ[i] = p[2]; } let w = 0;
  for (let k = 0; k < n[2]; k++) { const z = o[2] + k * h; for (let j = 0; j < n[1]; j++) { const y = o[1] + j * h; for (let i = 0; i < n[0]; i++) { const x = o[0] + i * h; let e = 1e30, a = 0; for (let q = 0; q < m; q++) { const p = PX[q] - x, r = PY[q] - y, t = PZ[q] - z, d = p * p + r * r + t * t; PD[q] = d; if (d < e) { e = d; a = q; } } const sx = PX[a], sy = PY[a], sz = PZ[a]; let b = 1e30, c = 1e30; for (let q = 0; q < m; q++) { if (q === a) continue; const p = PX[q] - sx, r = PY[q] - sy, t = PZ[q] - sz, v = (PD[q] - e) / (2 * Math.sqrt(p * p + r * r + t * t)); if (v < b) { c = b; b = v; } else if (v < c) c = v; } out[w++] = b; out[w++] = c; } } } return out; };
export const versions = { 'JavaScript as in the mock': plain, 'JavaScript, tighter': tight, 'WebAssembly': wasm(scalar), 'WebAssembly with SIMD': wasm(simd) }, sizes = { scalar: scalar.length, simd: simd.length };
// a cube of 80 mm, `steps` points a side, in blocks of 12; reach: how far from a border the numbers must be right
export const blocks = (pts, steps, reach = 6, from = 0, to = 1) => { const h = 80 / steps, B = 12, out = []; const kn = Math.ceil(steps / B); for (let k = Math.round(kn * from); k < Math.round(kn * to); k++) for (let j = 0; j < kn; j++) for (let i = 0; i < kn; i++) { const o = [i, j, k].map((v) => v * B * h), n = [i, j, k].map((v) => Math.min(B, steps - v * B)), c = o.map((v, a) => v + (n[a] - 1) * h / 2), r = Math.hypot(...n.map((v) => (v - 1) * h / 2)), d = pts.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])), lim = Math.min(...d) + 2 * r + 2 * reach; out.push({ n, o, h, pts, list: d.flatMap((v, a) => v <= lim ? [a] : []) }); } return out; };
