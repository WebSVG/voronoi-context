// Works out one proposed design and shows it. The engine, the core and the viewer are those of the editor, in kit/
import { makeViewer } from './kit/3d/viewer.js'; import { check, edit, colour, frameColour, fromLibrary } from './kit/app/design.js'; import { pack, unpack, isFrame, wasmCore } from './kit/3d/job.js';
const at = (f) => fetch(new URL('kit/' + f, import.meta.url)).then((r) => { if (!r.ok) throw new Error(f); return r; });
const lin = (h) => [1, 3, 5].map((k) => { const v = parseInt(h.slice(k, k + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
export const maker = async (canvas) => {
  const core = await wasmCore(await (await at('3d/core.wasm')).arrayBuffer()), view = makeViewer(canvas); view.dark(false);
  const design = async (x) => edit(x.from ? fromLibrary(await (await at(`app/library/${x.from}.json`)).json(), x.from) : check({ v: 2 }), x.d);
  const make = async (x, wanted = () => true) => {
    const d = await design(x); if (!wanted()) return;
    const m = unpack(core(pack(d, x.o))), col = new Float32Array(m.pos.length), of = colour(d), frame = lin(frameColour(d)), tops = []; let p = 0;
    for (let r = 0; r < m.runs.length; r += 2) { let z = -1e9; for (const e = p + m.runs[r + 1] * 3; p < e; p += 3) z = Math.max(z, m.pos[p + 2]); tops.push(z); }
    const own = tops.filter((_, k) => !isFrame(m.runs[k * 2])), lo = Math.min(...own), hi = Math.max(...own), ramp = x.ramp?.map(lin); p = 0; // colours by height
    for (let r = 0; r < m.runs.length; r += 2) { let c = frame; if (!isFrame(m.runs[r])) { if (ramp) { const t = (tops[r / 2] - lo) / (hi - lo || 1) * (ramp.length - 1), a = Math.min(ramp.length - 2, Math.floor(t)); c = ramp[a].map((v, k) => v + (ramp[a + 1][k] - v) * (t - a)); } else c = lin(of(m.runs[r])); } for (const e = p + m.runs[r + 1] * 3; p < e; p += 3) col.set(c, p); }
    if (x.up) { let low = 1e9; for (let k = 1; k < m.pos.length; k += 3) low = Math.min(low, m.pos[k]); for (let k = 0, n = 0; k < m.pos.length; k += 3, n += 4) { [m.pos[k + 1], m.pos[k + 2]] = [-m.pos[k + 2], m.pos[k + 1] - low]; [m.nor[n + 1], m.nor[n + 2]] = [-m.nor[n + 2], m.nor[n + 1]]; } }
    view.size(); view.show({ ...m, col, size: { w: Math.max(d.w, d.h), h: 0 } }); view.look(x.look);
    const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; m.pos.forEach((v, k) => { b[k % 3] = Math.min(b[k % 3], v); b[k % 3 + 3] = Math.max(b[k % 3 + 3], v); });
    return { size: [3, 4, 5].map((k) => Math.round(b[k] - b[k - 3])), triangles: m.idx.length / 3 };
  };
  const stl = async (x) => { const s = unpack(core(pack(await design(x), x.o, 'stl'))); return { open: s.open, mb: +(s.file.length / 1e6).toFixed(1) }; };
  return { make, stl, view };
};
