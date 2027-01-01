import fs from 'node:fs'; import { pathToFileURL } from 'node:url'; import { OcctKernel } from 'occt-wasm'; const k = await OcctKernel.init();
// All flat ready designs as STEP, read back by OpenCascade: size, volume and whether they are valid. Run it in a folder with occt-wasm, like check-cad.mjs:
// node check-flat.mjs <folder of the editor, with / at its end> [names of ready designs]. It needs the core built for wasm32, see core/build.mjs
const R = process.argv[2], im = (p) => import(pathToFileURL(R + p).href);
const { pack, unpack, wasmCore, solid, rolled } = await im('3d/job.js'), { work, region, solidOf, edit, check, ONE3, FLAT, AMOUNT } = await im('app/design.js'), { READY } = await im('3d/ready.js'), { inset } = await im('engine/index.js'), { fromLibrary } = await im('app/design.js');
const now = await wasmCore(fs.readFileSync(R + 'core/target/wasm32-unknown-unknown/release/voronoi_core.wasm'));
const ready = async (id) => { const x = READY.find((r) => r.id === id), from = x.from ? fromLibrary(JSON.parse(fs.readFileSync(R + 'app/library/' + x.from + '.json')), x.from) : check({ v: 2 }); return check(edit(from, { ...x.d, solid: x.solid })); };
const packStep = (d) => {
  const o = solidOf(d), out = work(solid(d)), no = (k) => ONE3[k].indexOf(o[k]), a = [6, no('look'), o.floor, o.amounts[o.look] ?? AMOUNT[o.look], o.lift, no('high'), o.seed, d.w, d.h, o.climb, o.mixed, no('tilt'), no('form'), o.bent, o.across ? 1 : 0, o.edge, 60];
  const rings = (l) => { a.push(l.length); for (const r of l) { a.push(r.length); for (const p of r) a.push(p[0], p[1]); } };
  rings(o.edge ? inset(region(d), solid(d).rim / 2) : []); rings(out.region); a.push(out.cells.length);
  for (const c of out.cells) { a.push(c.i, c.paths.length); for (const p of c.paths) { const l = []; for (const x of p) { if (x[0] === 'A') l[l.length - 1][2] = Math.tan(x[4] / 4); l.push([...x.slice(-2), 0]); } const e = l[l.length - 1]; if (l.length > 1 && Math.hypot(e[0] - l[0][0], e[1] - l[0][1]) < 1e-6) l.pop(); a.push(l.length, ...l.flat()); } }
  return new Uint8Array(new Float64Array(a).buffer);
};
const volume = ({ pos, idx }) => { let v = 0; for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => idx[i + k] * 3); v += (pos[a] * (pos[b + 1] * pos[c + 2] - pos[b + 2] * pos[c + 1]) - pos[a + 1] * (pos[b] * pos[c + 2] - pos[b + 2] * pos[c]) + pos[a + 2] * (pos[b] * pos[c + 1] - pos[b + 1] * pos[c])) / 6; } return v; };
const only = process.argv.slice(3); fs.mkdirSync('f', { recursive: true });
for (const x of READY) { if (only.length && !only.includes(x.id)) continue; const d = await ready(x.id); if (rolled(d)) continue;
  const b = now(pack(d)), m = unpack(b), zs = (() => { let l = 1e9, h = -1e9; for (let i = 2; i < m.pos.length; i += 3) { l = Math.min(l, m.pos[i]); h = Math.max(h, m.pos[i]); } return h - l; })();
  let t = performance.now(); try { const s = unpack(now(packStep(d))); const t1 = performance.now() - t; fs.writeFileSync(`f/${x.id}.step`, s.file); t = performance.now(); const o = k.importStep(new TextDecoder().decode(s.file)), bb = k.getBoundingBox(o, false);
    console.log(x.id, `${x.solid.look}/${x.solid.form || 'flat'}/${x.solid.high || 'level'}`, 'faces', s.faces, 'kB', s.file.length / 1000 | 0, 'ms', t1 | 0, '| occt ms', performance.now() - t | 0, 'solids', k.getSubShapes(o, 'solid').length, 'valid', k.isValid(o), 'volume', k.getVolume(o).toFixed(0), 'mesh', volume(m).toFixed(0), 'high', JSON.stringify(bb.zmax - bb.zmin), zs.toFixed(2)); } catch (e) { console.log(x.id, 'ERROR', e.message); } }
