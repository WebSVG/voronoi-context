// One job after the other, so that the page keeps moving.
import { make } from './make.js';
import { LIST } from './list.js';
let line = Promise.resolve(); const gone = new Set();
onmessage = ({ data }) => { if (data.stop) { gone.add(data.stop); return; } line = line.then(async () => { if (gone.delete(data.no)) return postMessage({ no: data.no, stopped: true }); const t = performance.now(); try { const m = await make(LIST[data.n], data.v, data.tint, data.small); postMessage({ no: data.no, m, ms: performance.now() - t }, [m.pos.buffer, m.nor.buffer, m.col.buffer, m.idx.buffer].filter((b, i, l) => l.indexOf(b) === i)); } catch (e) { postMessage({ no: data.no, error: String(e?.stack || e).slice(0, 400) }); } }); };
