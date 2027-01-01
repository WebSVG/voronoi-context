// The trial core: numbers in, a shape out. Layout of a job: trial/src/lib.rs
export const load = async (url) => {
  const x = (await WebAssembly.instantiate(await (await fetch(url)).arrayBuffer())).instance.exports;
  return (job) => {
    const to = x.room(job.length); new Float64Array(x.memory.buffer, to, job.length).set(job); const n = x.go(), from = x.answer(), b = x.memory.buffer.slice(from, from + n), [pts, corners, ...note] = new Uint32Array(b, 0, 6); let at = 24;
    const take = (Kind, k) => new Kind(b, (at += k) - k, k / Kind.BYTES_PER_ELEMENT); return { pos: take(Float32Array, pts * 12), nor: take(Int8Array, pts * 4), cell: take(Uint32Array, pts * 4), idx: take(Uint32Array, corners * 4), note };
  };
};
