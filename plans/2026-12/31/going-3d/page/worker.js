// Works out a mesh away from the page, so that turning and scrolling stay smooth.
import { IDEAS, build } from './kit.js';
onmessage = ({ data: { no, id, p, res } }) => { const m = build(IDEAS.find((i) => i.id === id), p, res); delete m.pts; postMessage({ no, id, m, last: res }, [m.pos.buffer, m.nor.buffer, m.col.buffer, m.deep.buffer, m.idx.buffer]); };
