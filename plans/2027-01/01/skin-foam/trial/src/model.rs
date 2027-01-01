//! A model from outside: triangles to distances. Exact near the surface, good enough further away.
use crate::{mesh::*, shape::*, Job};
use std::cell::RefCell;
thread_local! { static TRIS: RefCell<Vec<[V; 3]>> = const { RefCell::new(Vec::new()) }; }
/// stands for opening an STL: takes the duck as triangles. Mode 4 leaves out every 100th one
pub fn load(j: &Job) -> Mesh { let m = crate::field::solid(j); let mut t: Vec<[V; 3]> = m.idx.chunks_exact(3).map(|t| [0, 1, 2].map(|k| m.pos[t[k] as usize])).collect(); if j.mode == 4 { let mut i = 0; t.retain(|_| { i += 1; i % 100 != 0 }); } TRIS.with_borrow_mut(|o| *o = t); m }
fn near(p: V, [a, b, c]: [V; 3]) -> f32 { // squared distance to a triangle
    let dot = |a: V, b: V| a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; let to = |t: f32, u: f32, ab: V, ac: V| { let q = [0, 1, 2].map(|k| p[k] - a[k] - ab[k] * t - ac[k] * u); dot(q, q) };
    let (ab, ac, ap) = (sub(b, a), sub(c, a), sub(p, a)); let (d1, d2) = (dot(ab, ap), dot(ac, ap)); if d1 <= 0.0 && d2 <= 0.0 { return dot(ap, ap) } let bp = sub(p, b); let (d3, d4) = (dot(ab, bp), dot(ac, bp)); if d3 >= 0.0 && d4 <= d3 { return dot(bp, bp) }
    let vc = d1 * d4 - d3 * d2; if vc <= 0.0 && d1 >= 0.0 && d3 <= 0.0 { return to(d1 / (d1 - d3), 0.0, ab, ac) } let cp = sub(p, c); let (d5, d6) = (dot(ab, cp), dot(ac, cp)); if d6 >= 0.0 && d5 <= d6 { return dot(cp, cp) }
    let vb = d5 * d2 - d1 * d6; if vb <= 0.0 && d2 >= 0.0 && d6 <= 0.0 { return to(0.0, d2 / (d2 - d6), ab, ac) } let va = d3 * d6 - d5 * d4; if va <= 0.0 && d4 - d3 >= 0.0 && d5 - d6 >= 0.0 { let w = (d4 - d3) / ((d4 - d3) + (d5 - d6)); return to(1.0 - w, w, ab, ac) }
    let s = 1.0 / (va + vb + vc); to(vb * s, vc * s, ab, ac) }
pub fn table(h: f32) -> Table { TRIS.with_borrow(|l| {
    let (mut lo, mut hi) = ([f32::MAX; 3], [f32::MIN; 3]); for t in l { for p in t { for k in 0..3 { lo[k] = lo[k].min(p[k]); hi[k] = hi[k].max(p[k]); } } }
    let band = 1.8 * h; let n = [0, 1, 2].map(|k| ((hi[k] - lo[k]) / h).ceil() as usize + 9); let o = [0, 1, 2].map(|k| (lo[k] + hi[k]) / 2.0 - (n[k] - 1) as f32 * h / 2.0); let mut v = vec![1e6f32; n[0] * n[1] * n[2]]; let (a, ab) = (n[0], n[0] * n[1]);
    let mut vote = vec![0u8; v.len()]; let mut hits: [Vec<Vec<f32>>; 3] = [vec![vec![]; n[1] * n[2]], vec![vec![]; n[0] * n[2]], vec![vec![]; n[0] * n[1]]];
    for t in l { let r = [0, 1, 2].map(|k| { let (x, y) = (t[0][k].min(t[1][k]).min(t[2][k]), t[0][k].max(t[1][k]).max(t[2][k])); ((((x - band - o[k]) / h).ceil().max(0.0)) as usize, (((y + band - o[k]) / h) as usize).min(n[k] - 1)) });
        for z in r[2].0..=r[2].1 { for y in r[1].0..=r[1].1 { for x in r[0].0..=r[0].1 { let q = z * ab + y * a + x; v[q] = v[q].min(near([o[0] + x as f32 * h, o[1] + y as f32 * h, o[2] + z as f32 * h], *t)); } } }
        for s in 0..3 { let (u, w) = ([1, 0, 0][s], [2, 2, 1][s]); let eps = 1.37e-4 * h; for j in r[w].0..=r[w].1 { let y = o[w] + j as f32 * h + eps; for i in r[u].0..=r[u].1 { let x = o[u] + i as f32 * h + eps * 1.7; // where a line along axis s meets the triangle
            let e = |p: V, q: V| (q[u] - p[u]) * (y - p[w]) - (q[w] - p[w]) * (x - p[u]); let (e0, e1, e2) = (e(t[0], t[1]), e(t[1], t[2]), e(t[2], t[0])); if (e0 >= 0.0 && e1 >= 0.0 && e2 >= 0.0) || (e0 <= 0.0 && e1 <= 0.0 && e2 <= 0.0) { let sum = e0 + e1 + e2; if sum.abs() > 1e-12 { hits[s][j * n[u] + i].push((t[2][s] * e0 + t[0][s] * e1 + t[1][s] * e2) / sum); } } } } } }
    for s in 0..3 { let (u, w) = ([1, 0, 0][s], [2, 2, 1][s]); let step = [1, a, ab]; for j in 0..n[w] { for i in 0..n[u] { let l = &mut hits[s][j * n[u] + i]; if l.is_empty() { continue } l.sort_unstable_by(|a, b| a.total_cmp(b)); let mut k = 0; for q in 0..n[s] { let p = o[s] + q as f32 * h; while k < l.len() && l[k] < p { k += 1; } if k % 2 == 1 { vote[j * step[w] + i * step[u] + q * step[s]] += 1; } } } } }
    for v in &mut v { *v = v.sqrt(); }
    // further away step by step from the neighbours, there and back. About 5 % too long at worst
    let (d2, d3) = (h * 2f32.sqrt(), h * 3f32.sqrt()); let back = [(1, h), (a, h), (ab, h), (a + 1, d2), (a - 1, d2), (ab + 1, d2), (ab - 1, d2), (ab + a, d2), (ab - a, d2), (ab + a + 1, d3), (ab + a - 1, d3), (ab - a + 1, d3), (ab - a - 1, d3)];
    for z in 1..n[2] - 1 { for y in 1..n[1] - 1 { for x in 1..n[0] - 1 { let q = z * ab + y * a + x; if v[q] > band { let mut b = v[q]; for (o, w) in back { b = b.min(v[q - o] + w); } v[q] = b; } } } }
    for z in (1..n[2] - 1).rev() { for y in (1..n[1] - 1).rev() { for x in (1..n[0] - 1).rev() { let q = z * ab + y * a + x; if v[q] > band { let mut b = v[q]; for (o, w) in back { b = b.min(v[q + o] + w); } v[q] = b; } } } }
    for (v, t) in v.iter_mut().zip(&vote) { if *t > 1 { *v = -*v; } } Table { o: [-((n[0] - 1) as f32) * h / 2.0, -((n[1] - 1) as f32) * h / 2.0, -((n[2] - 1) as f32) * h / 2.0], h, n, v } }) }
