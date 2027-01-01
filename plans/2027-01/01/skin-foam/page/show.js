import { makeViewer } from './viewer.js'; import { load } from './core.js'; import { job, paint } from './design.js';
/** a viewer with the trial core: show(design, rough) gives the time and the size */
export const makeShow = async (canvas) => { const run = await load('trial.wasm'), v = makeViewer(canvas); return { v, show: (d, rough, style) => { const t = performance.now(), m = run(job(d, rough)), ms = performance.now() - t, size = v.show({ ...m, col: paint(m, d), size: { w: 100, h: 100 }, style }); return { ms, size, tri: m.idx.length / 3, note: m.note }; } }; };
