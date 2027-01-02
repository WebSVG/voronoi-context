// Builds one animal at a time, so that the page keeps moving.
importScripts('animals.js');
onmessage = (e) => { const { key, id, opt } = e.data; try { const m = ANIMALS.build(id, opt), { pos, nor, kind, box, holes } = m; postMessage({ key, pos, nor, kind, box, holes }, [pos.buffer, nor.buffer, kind.buffer]); } catch (x) { postMessage({ key, error: String(x) }); } };
