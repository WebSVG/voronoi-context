//! Cells in space as a field on a grid, and its surface. Blocks far from the surface are skipped.
//! Each grid cube gives one point for each separate piece of surface in it, so no edge has more than two triangles.
use crate::{mesh::*, shape::*, Job};
use std::collections::HashMap;
const B: usize = 8;
const L: usize = 4;
type F = [f32; L];
type S = [f32; 4];
/// for 4 points at once: the distance to the nearest border and to the second nearest. The 4th number of a seed says whether
/// its bubble is kept: the last two results are 1 if one of the two, or one of the three nearest bubbles is
#[inline(always)]
fn borders(l: &[S], x: F, y: f32, z: f32) -> (F, F, F, F) {
    let (mut e, mut p) = ([f32::MAX; L], [[0.0f32; L]; 4]);
    for s in l { let (dy, dz) = (s[1] - y, s[2] - z); let yz = dy * dy + dz * dz; for k in 0..L { let dx = s[0] - x[k]; let q = dx * dx + yz; let c = q < e[k]; e[k] = if c { q } else { e[k] }; for a in 0..4 { p[a][k] = if c { s[a] } else { p[a][k] }; } } }
    let (mut b, mut c, mut bk, mut ck) = ([1e6f32; L], [1e6f32; L], [0.0f32; L], [0.0f32; L]);
    for s in l { let (dy, dz) = (s[1] - y, s[2] - z); let yz = dy * dy + dz * dz; for k in 0..L { let dx = s[0] - x[k]; let q = dx * dx + yz - e[k]; let (ux, uy, uz) = (s[0] - p[0][k], s[1] - p[1][k], s[2] - p[2][k]); let w = ux * ux + uy * uy + uz * uz; let v = q * 0.5 / w.max(1e-9).sqrt(); let v = if w < 1e-6 { 1e6 } else { v }; let (near, mid) = (v < b[k], v < c[k]);
        c[k] = if near { b[k] } else if mid { v } else { c[k] }; ck[k] = if near { bk[k] } else if mid { s[3] } else { ck[k] }; b[k] = if near { v } else { b[k] }; bk[k] = if near { s[3] } else { bk[k] }; } }
    for k in 0..L { bk[k] = bk[k].max(p[3][k]); ck[k] = ck[k].max(bk[k]); } (b, c, bk, ck)
}
struct Grid { o: V, h: f32, n: [usize; 3], v: Vec<f32>, on: Vec<bool>, nb: [usize; 3] }
fn grid(half: V, pad: f32, h: f32) -> Grid { let nb = half.map(|q| ((2.0 * (q + pad) / h).ceil() as usize + 2).div_ceil(B)); let n = nb.map(|q| q * B); Grid { o: n.map(|q| -((q - 1) as f32) * h / 2.0), h, n, v: vec![1.0; n[0] * n[1] * n[2]], on: vec![false; nb[0] * nb[1] * nb[2]], nb } }
pub fn solid(j: &Job) -> Mesh { let s = Shape::new(&Job { more: j.more, ..*j }); let g = fill(&s, j.h as f32, 2.0, 0.0, &[], 0.0, &|d, _, _, _, _, _| d); surface(&g, &[]) }
/// f(d, b, c): the value from the distance to the shape and the two nearest borders. deep: how far inside the shape there is still surface
fn fill(s: &Shape, h: f32, pad: f32, deep: f32, seeds: &[V], reach: f32, f: &dyn Fn(f32, f32, f32, f32, V, [f32; 2]) -> f32) -> Grid { kept(s, h, pad, deep, seeds, &[], reach, f) }
#[allow(clippy::too_many_arguments)]
fn kept(s: &Shape, h: f32, pad: f32, deep: f32, seeds: &[V], keep: &[bool], reach: f32, f: &dyn Fn(f32, f32, f32, f32, V, [f32; 2]) -> f32) -> Grid {
    let mut g = grid(s.half, pad, h); let n = g.n; let r = h * (B - 1) as f32 * 0.5 * 3f32.sqrt() + h; let mut near: Vec<S> = vec![];
    for bz in 0..g.nb[2] { for by in 0..g.nb[1] { for bx in 0..g.nb[0] { let c = [bx, by, bz]; let m = [0, 1, 2].map(|k| g.o[k] + ((c[k] * B) as f32 + (B - 1) as f32 / 2.0) * h); let d = s.d(m); if s.end(m) < -r - 2.0 || d > r * 1.15 + pad - 2.0 { continue }
        let lose = d < -deep - r * 1.15; if lose { let v = f(-1e5, 1e5, 1e5, 1e5, [0.0, 1e5, 1e5], [1.0; 2]); for z in 0..B { for y in 0..B { let q = ((bz * B + z) * n[1] + by * B + y) * n[0] + bx * B; g.v[q..q + B].fill(v); } } continue }
        if !seeds.is_empty() { let mut e = f32::MAX; let q = |p: &V| ((p[0] - m[0]).powi(2) + (p[1] - m[1]).powi(2) + (p[2] - m[2]).powi(2)).sqrt(); for p in seeds { e = e.min(q(p)); } let w = e + 2.0 * r + 2.0 * reach; near.clear(); near.extend(seeds.iter().enumerate().filter(|(_, p)| q(p) <= w).map(|(i, p)| [p[0], p[1], p[2], if keep.is_empty() || keep[i] { 1.0 } else { 0.0 }])); let (b, c, x, y) = borders(&near, [m[0]; L], m[1], m[2]); let v = f(d, b[0], c[0], s.end(m), m, [x[0], y[0]]); if keep.is_empty() && v.abs() > r * 1.3 { if v < 0.0 { for z in 0..B { for y in 0..B { let q = ((bz * B + z) * n[1] + by * B + y) * n[0] + bx * B; g.v[q..q + B].fill(-1.0); } } } continue } }
        g.on[(bz * g.nb[1] + by) * g.nb[0] + bx] = true;
        for z in 0..B { let pz = g.o[2] + (bz * B + z) as f32 * h; for y in 0..B { let py = g.o[1] + (by * B + y) as f32 * h; let q = ((bz * B + z) * n[1] + by * B + y) * n[0] + bx * B; for x in (0..B).step_by(L) { let mut px = [0.0; L]; for k in 0..L { px[k] = g.o[0] + (bx * B + x + k) as f32 * h; } let (b, c, x2, x3) = if near.is_empty() { ([0.0; L], [0.0; L], [0.0; L], [0.0; L]) } else { borders(&near, px, py, pz) }; for k in 0..L { let d = s.d([px[k], py, pz]); let v = f(d, b[k], c[k], s.end([px[k], py, pz]), [px[k], py, pz], [x2[k], x3[k]]); g.v[q + x + k] = if v == 0.0 { 1e-6 } else { v }; } } } }
    } } } g
}
// corners of a cube are numbered x + 2y + 4z; edges by their two corners; faces by four corners in a ring
const EDGE: [[usize; 2]; 12] = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
const FACE: [[usize; 4]; 6] = [[0, 2, 6, 4], [1, 3, 7, 5], [0, 1, 5, 4], [2, 3, 7, 6], [0, 1, 3, 2], [4, 5, 7, 6]];
fn edge(a: usize, b: usize) -> usize { EDGE.iter().position(|e| *e == [a.min(b), a.max(b)]).unwrap() }
/// for each of the 256 cubes: which piece of surface each edge belongs to, and how many there are
fn pieces() -> Vec<([u8; 12], u8)> { (0..256usize).map(|m| { let ins = |c: usize| m >> c & 1 == 1; let mut id: [usize; 12] = std::array::from_fn(|i| i); let mut join = |a: usize, b: usize| { let (x, y) = (id[a], id[b]); for v in &mut id { if *v == y { *v = x } } };
    for f in FACE { let e: Vec<usize> = (0..4).filter(|&k| ins(f[k]) != ins(f[(k + 1) % 4])).map(|k| edge(f[k], f[(k + 1) % 4])).collect(); if e.len() == 2 { join(e[0], e[1]) } else if e.len() == 4 { for k in 0..4 { if ins(f[k]) { join(edge(f[k], f[(k + 1) % 4]), edge(f[k], f[(k + 3) % 4])) } } } }
    let mut out = ([255u8; 12], 0u8); let mut seen: Vec<usize> = vec![]; for e in 0..12 { if ins(EDGE[e][0]) != ins(EDGE[e][1]) { let p = seen.iter().position(|&v| v == id[e]).unwrap_or_else(|| { seen.push(id[e]); seen.len() - 1 }); out.0[e] = p as u8; } } out.1 = seen.len() as u8; out }).collect() }
fn surface(g: &Grid, seeds: &[V]) -> Mesh {
    let t = pieces(); let mut m = Mesh::default(); let [nx, ny, nz] = g.n; let (a, ab) = (nx, nx * ny); let off = [0, 1, a, a + 1, ab, ab + 1, ab + a, ab + a + 1]; let v = &g.v; let mut first = vec![vec![u32::MAX; ab]; 2]; let mut extra: HashMap<(usize, usize, usize), u32> = HashMap::new(); let mut mended = 0; let mut made = std::collections::HashSet::new();
    let pos = |q: usize| [q % nx, q / nx % ny, q / ab]; let mask = |q: usize| { let mut m = 0; for (e, o) in off.iter().enumerate() { if v[q + o] < 0.0 { m |= 1 << e } } m };
    let meet = |p: usize, q: usize| { let (x, y) = (v[p], v[q]); let t = x / (x - y); let (a, b) = (pos(p), pos(q)); [0, 1, 2].map(|k| g.o[k] + (a[k] as f32 + (b[k] as f32 - a[k] as f32) * t) * g.h) };
    let on = |i: usize, j: usize, k: usize| g.on[(k / B * g.nb[1] + j / B) * g.nb[0] + i / B];
    for k in 0..nz - 1 { let cur = k % 2; first[cur].fill(u32::MAX); let bk = [k / B, (k + 1) / B];
        for bj in 0..g.nb[1] { for bi in 0..g.nb[0] { let any = bk.iter().any(|&z| (bj..=(bj + 1).min(g.nb[1] - 1)).any(|y| (bi..=(bi + 1).min(g.nb[0] - 1)).any(|x| g.on[(z * g.nb[1] + y) * g.nb[0] + x]))); if !any { continue }
            for j in bj * B..((bj + 1) * B).min(ny - 1) { for i in bi * B..((bi + 1) * B).min(nx - 1) { let q = k * ab + j * a + i; let w = mask(q); if w == 0 || w == 255 { continue } let (id, n) = &t[w]; first[cur][j * a + i] = m.pos.len() as u32;
                let mut s = [[0f32; 4]; 4]; for e in 0..12 { if id[e] != 255 { let p = meet(q + off[EDGE[e][0]], q + off[EDGE[e][1]]); let s = &mut s[id[e] as usize]; for k in 0..3 { s[k] += p[k]; } s[3] += 1.0; } } for s in &s[..*n as usize] { m.add([s[0] / s[3], s[1] / s[3], s[2] / s[3]], FRAME); } } } } }
        // each grid edge that the surface crosses becomes a piece with four corners
        for bj in 0..g.nb[1] { for bi in 0..g.nb[0] { for j in (bj * B).max(1)..((bj + 1) * B).min(ny - 1) { for i in (bi * B).max(1)..((bi + 1) * B).min(nx - 1) { let q = k * ab + j * a + i; let s = v[q] < 0.0; if !on(i, j, k) && !on(i + 1, j, k) && !on(i, j + 1, k) && !on(i, j, k + 1) { continue }
            for (ax, step) in [1, a, ab].into_iter().enumerate() { if (v[q + step] < 0.0) == s || (ax < 2 && k == 0) { continue } let (u, w) = [(a, ab), (ab, 1), (1, a)][ax]; // the four cubes around the edge, turning left seen from its far end
                let cubes = [q - u - w, q - w, q, q - u]; let bit = |c: usize| { let d = q - c; off.iter().position(|o| *o == d).unwrap() }; let far = |c: usize| { let d = q + step - c; off.iter().position(|o| *o == d).unwrap() };
                let id = |c: usize| { let (b, f) = (bit(c), far(c)); (t[mask(c)].0[edge(b, f)], t[mask(c)]) }; let mut ring: Vec<u32> = Vec::with_capacity(8);
                for x in 0..4 { let (c, d) = (cubes[x], cubes[(x + 1) % 4]); let (ci, ct) = id(c); ring.push(first[(c / ab) % 2][c % ab] + ci as u32);
                    // the face between two cubes: if two strips of surface cross it and join on both sides, each gets a point of its own there
                    let side = if x % 2 == 0 { w } else { u }; let _ = side; let (lo, hi) = (c.min(d), c.max(d)); let dir = off.iter().position(|o| *o == hi - lo).unwrap(); let face = FACE.iter().find(|f| f.iter().all(|&e| e & dir == dir)).unwrap(); let ml = mask(lo); let sg = face.map(|e| ml >> e & 1 == 1); if sg[0] == sg[1] || sg[1] == sg[2] || sg[2] == sg[3] { continue }
                    let (_, dt) = id(d); let (tl, th) = if c == lo { (ct, dt) } else { (dt, ct) }; let ins: Vec<usize> = (0..4).filter(|&k| sg[k]).collect(); let pl = ins.iter().map(|&k| tl.0[edge(face[k], face[(k + 1) % 4])]).collect::<Vec<_>>(); let ph = ins.iter().map(|&k| th.0[edge(face[k] ^ dir, face[(k + 1) % 4] ^ dir)]).collect::<Vec<_>>(); if pl[0] != pl[1] || ph[0] != ph[1] { continue }
                    let mine = if s { q } else { q + step }; let kk = face.iter().position(|&e| lo + off[e] == mine).unwrap(); let key = (lo, dir, mine); let p = *extra.entry(key).or_insert_with(|| { let (x, y) = (meet(mine, lo + off[face[(kk + 1) % 4]]), meet(mine, lo + off[face[(kk + 3) % 4]])); mended += 1; m.add([0, 1, 2].map(|k| (x[k] + y[k]) / 2.0), FRAME) }); made.insert(p); ring.push(p); }
                if !s { ring.reverse(); } if ring.len() > 4 { let at = ring.iter().position(|p| made.contains(p)).unwrap(); ring.rotate_left(at); } // from a point on a face, or a diagonal would join two cubes again
                for x in 1..ring.len() - 1 { m.idx.extend([ring[0], ring[x], ring[x + 1]]); } } } } } }
    }
    if !seeds.is_empty() { let (o, w) = (g.o, 6.0f32); let n = [0, 1, 2].map(|k| (g.n[k] as f32 * g.h / w) as usize + 1); let mut lists: Vec<Vec<u32>> = vec![vec![]; n[0] * n[1] * n[2]]; let hd = w * 0.87; // which cell a point belongs to
        for (p, c) in m.pos.iter().zip(&mut m.cell) { let i = [0, 1, 2].map(|k| (((p[k] - o[k]) / w).max(0.0) as usize).min(n[k] - 1)); let l = &mut lists[(i[2] * n[1] + i[1]) * n[0] + i[0]]; let d = |s: &V, q: V| ((s[0] - q[0]).powi(2) + (s[1] - q[1]).powi(2) + (s[2] - q[2]).powi(2)).sqrt(); if l.is_empty() { let q = [0, 1, 2].map(|k| o[k] + (i[k] as f32 + 0.5) * w); let e = seeds.iter().map(|s| d(s, q)).fold(f32::MAX, f32::min); l.extend(seeds.iter().enumerate().filter(|(_, s)| d(s, q) <= e + 2.0 * hd + 1.0).map(|(i, _)| i as u32)); } let mut e = f32::MAX; for &s in l.iter() { let q = d(&seeds[s as usize], *p); if q < e { e = q; *c = s; } } } }
    m.normals(); m.note[1] = mended; m.note[2] = g.on.iter().filter(|v| **v).count() as u32; m.note[3] = g.on.len() as u32; m
}
pub fn build(j: &Job) -> Mesh {
    if j.mode > 4 { return deep(j) }
    let s = Shape::new(j); let (h, bar, wall, am) = (j.h as f32, j.bar as f32 / 2.0, j.wall as f32, j.amount as f32); let k = (j.round as f32 * 3.0).max(0.01); let soft = move |b: f32, c: f32| { let q = (k - (b - c).abs()).max(0.0) / k; b.min(c) - q * q * k / 4.0 };
    let skin = j.mode == 1; let whole = !skin && j.look == 3; let seeds = s.seeds(j, skin, whole); let reach = bar + k + am + 2.0; let mut m;
    if skin { let (pad, f): (f32, Box<dyn Fn(f32, f32, f32, f32) -> f32>) = match j.look {
            0 => (2.0, Box::new(move |d, b, c, _| ((d + wall / 2.0).abs() - wall / 2.0).max(soft(b, c) - bar))), // open cells in a shell
            1 => (2.0 + am, Box::new(move |d, b, _, _| { let e = (b / 5.0).min(1.0); let o = d - am * (1.0 - (1.0 - e) * (1.0 - e)).max(0.0).sqrt(); (o * 0.75).max(-(d + wall)) })), // swells, hollow
            3 => (2.0, Box::new(move |d, b, c, _| (d + am).min(d.max(soft(b, c) - bar)).max(-(d + wall + am)))), // bars stand out, closed
            4 => (2.0, Box::new(move |d, b, _, _| { let e = ((b - bar) / 5.0).clamp(0.0, 1.0); ((d + am * (1.0 - (1.0 - e) * (1.0 - e)).sqrt()) * 0.75).max(-(d + wall + am)) })), // each cell a smooth dip
            _ => (2.0, Box::new(move |d, b, _, _| d.max((bar - b).min(d + am)))) }; // grooves in a solid model
        let g = fill(&s, h, pad, if j.look == 2 { am + 1.0 } else { wall + am + 1.0 }, &seeds, reach, &|d, b, c, e, _, _| f(d, b, c, e)); m = surface(&g, &seeds); }
    else if whole { // whole bubbles whose middle lies in the shape
        let inn: Vec<V> = seeds.iter().cloned().filter(|p| s.d(*p) < 1.0).collect(); m = bubbles(&s, &seeds, &inn, h, bar, k); }
    else { let f: Box<dyn Fn(f32, f32, f32, f32) -> f32> = match j.look {
            0 => Box::new(move |d, b, c, _| d.max(((b * b + c * c).sqrt().min((b * b + (d + bar) * (d + bar)).sqrt()) - bar) * 0.9)), // rods, also along the cut
            1 => Box::new(move |d, b, c, _| d.max(soft(b, c) - bar)), // walls
            _ => Box::new(move |d, b, c, _| d.max(bar - soft(b, c))) }; // stones
        let g = fill(&s, h, 2.0, 1e4, &seeds, reach, &|d, b, c, e, _, _| f(d, b, c, e)); m = surface(&g, &seeds); }
    m.note[0] = seeds.len() as u32; m
}
fn bubbles(s: &Shape, seeds: &[V], inn: &[V], h: f32, bar: f32, k: f32) -> Mesh { // the union of chosen cells: near a border to an outside cell there is a surface
    let mut all = Shape::new(&Job { mode: 2, shape: 0, n: 0, bar: 0.0, wall: 0.0, look: 0, seed: 0, even: 0, h: 1.0, w: 2.0, tall: 2.0, small: 0.0, round: 0.0, amount: 0.0, more: &[] }); all.half = s.half.map(|v| v + 11.0);
    let is: std::collections::HashSet<[u32; 3]> = inn.iter().map(|p| p.map(f32::to_bits)).collect(); let list: Vec<(V, bool)> = seeds.iter().map(|p| (*p, is.contains(&p.map(f32::to_bits)))).collect();
    let nb = all.half.map(|q| ((2.0 * (q + 2.0) / h).ceil() as usize + 2).div_ceil(B)); let n = nb.map(|q| q * B); let o = [0, 1, 2].map(|i| -((n[i] - 1) as f32) * h / 2.0); let mut g = Grid { o, h, n, v: vec![1.0; n[0] * n[1] * n[2]], on: vec![false; nb[0] * nb[1] * nb[2]], nb }; let r = h * (B - 1) as f32 * 0.5 * 3f32.sqrt() + h; let mut near: Vec<(V, bool)> = vec![];
    for bz in 0..nb[2] { for by in 0..nb[1] { for bx in 0..nb[0] { let c = [bx, by, bz]; let m = [0, 1, 2].map(|i| o[i] + ((c[i] * B) as f32 + 3.5) * h); let q = |p: &V| ((p[0] - m[0]).powi(2) + (p[1] - m[1]).powi(2) + (p[2] - m[2]).powi(2)).sqrt(); let e = list.iter().map(|p| q(&p.0)).fold(f32::MAX, f32::min); near.clear(); near.extend(list.iter().filter(|p| q(&p.0) <= e + 2.0 * r + 2.0 * (bar + k + 2.0))); if near.iter().all(|p| !p.1) { continue } g.on[(bz * nb[1] + by) * nb[0] + bx] = true;
        for z in 0..B { for y in 0..B { for x in 0..B { let p = [o[0] + (bx * B + x) as f32 * h, o[1] + (by * B + y) as f32 * h, o[2] + (bz * B + z) as f32 * h]; let d2 = |a: V| (a[0] - p[0]).powi(2) + (a[1] - p[1]).powi(2) + (a[2] - p[2]).powi(2); let (mut b, mut e) = (near[0], f32::MAX); for s in &near { let q = d2(s.0); if q < e { e = q; b = *s; } } let (mut b1, mut b2) = (1e6f32, 1e6f32); for s in &near { let u = sub(s.0, b.0); let w = u[0] * u[0] + u[1] * u[1] + u[2] * u[2]; if w < 1e-6 { continue } let v = (d2(s.0) - e) / (2.0 * w.sqrt()); if v < b1 { b2 = b1; b1 = v } else if v < b2 { b2 = v } } let qk = (k - (b1 - b2).abs()).max(0.0) / k; let v = if b.1 { (bar - (b1 - qk * qk * k / 4.0)).min(s.d(p) + 9.0) } else { bar + b1 }.max(all.d(p)); g.v[((bz * B + z) * n[1] + by * B + y) * n[0] + bx * B + x] = if v == 0.0 { 1e-6 } else { v }; } } }
    } } } surface(&g, seeds) }
/// One way from Skin to Foam. `wall` is the depth T. The net of the skin is always there outside.
/// Up to half a cell, only the seeds on the skin count: the net gets a twin inside, joined by rods (look 0) or walls (look 1).
/// Deeper, whole bubbles are added below, one by one, and none is ever cut inside: a bubble is kept when its seed is less deep than T - half a cell.
fn deep(j: &Job) -> Mesh {
    let s = Shape::new(j); let (mut seeds, n, wide) = s.layered(j, 0.85); let (h, r, t) = (j.h as f32, j.bar as f32 / 2.0, j.wall as f32); let k = (j.round as f32 * 3.0).max(0.01); let net = (j.amount as f32).min(t);
    // over 1000, `wall` is a place on the way, 0..1: up to SPLIT the net gets its twin, then the bubbles below are added by their depth, evenly
    const SPLIT: f32 = 0.35; let way = t - 1000.0; let (t, share) = if way < 0.0 { (t, None) } else if way < SPLIT { (net + (0.499 * wide - net).max(0.0) * way / SPLIT, None) } else { (1e5, Some((way - SPLIT) / (1.0 - SPLIT))) }; let net = net.min(t);
    let twin = t < 0.5 * wide; let depth: Vec<f32> = seeds.iter().map(|p| -s.d(*p)).collect(); let mut order: Vec<usize> = (n..seeds.len()).collect(); order.sort_by(|a, b| depth[*a].total_cmp(&depth[*b])); let limit = match share { Some(q) => { let k = (q * order.len() as f32 + 0.001) as usize; if k == 0 { 0.0 } else { depth[order[k - 1]] } } None => t - 0.5 * wide };
    let t = if share.is_some() { limit + 0.5 * wide } else { t }; let keep: Vec<bool> = if twin { seeds.truncate(n); vec![] } else { (0..seeds.len()).map(|i| i < n || depth[i] <= limit).collect() };
    let soft = move |b: f32, c: f32| { let q = (k - (b - c).abs()).max(0.0) / k; b.min(c) - q * q * k / 4.0 }; let rods = j.look == 0; let (cut, floor, low) = (j.mode == 6, s.floor, -s.half[2]);
    let g = |d: f32, b: f32, c: f32, e: f32, q: [f32; 2]| { let bars = soft(b, c).min(e - r * 1.2) - r; let front = d.max(-(d + net)).max(-e).max(bars); let all = d.max(-e).max(if twin { -(d + t) } else { -1e6 });
        if !rods { return front.min(all.max(if q[0] > 0.0 { bars } else { 1.0 })) }
        let rod = if q[1] > 0.0 { ((b * b + c * c).sqrt().min(if q[0] > 0.0 { (b * b + (e - r) * (e - r)).sqrt() } else { 1e6 }) - r) * 0.9 } else { 1.0 }; let v = front.min(all.max(rod)); if twin { v.min((d + t - net).max(-(d + t)).max(-e).max(bars)) } else { v } };
    let f = |d: f32, b: f32, c: f32, e: f32, p: V, q: [f32; 2]| { let v = g(d, b, c, e, q); let v = if floor { v.min(d.max(p[2] - low - 2.4).max(-e)) } else { v }; if cut { v.max(-p[1] - 0.01) } else { v } };
    let g = kept(&s, h, 2.0, if floor { 1e4 } else if twin { t + 1.0 } else { t + wide }, &seeds, &keep, r + k + 3.0, &f); let mut m = surface(&g, &seeds); m.note[0] = n as u32; m.note[1] = keep.iter().filter(|v| **v).count().max(n) as u32 - n as u32; m.note[2] = (wide * 100.0) as u32; m
}
/// Does the outside stay the same? Looks at many places on the skin: how many of them belong to an inner seed
pub fn outside(j: &Job, away: f32) -> (f64, f64, usize, usize) { let s = Shape::new(j); let (seeds, n, wide) = s.layered(j, away); let probe = s.seeds(&Job { n: 1400, even: 0, seed: 77, small: 0.0, more: j.more, ..*j }, true, false); let inner = probe.iter().filter(|p| { let d = |q: &V| (q[0] - p[0]).powi(2) + (q[1] - p[1]).powi(2) + (q[2] - p[2]).powi(2); let m = |l: &[V]| l.iter().map(d).fold(f32::MAX, f32::min); m(&seeds[n..]) < m(&seeds[..n]) }).count(); (inner as f64 / probe.len() as f64 * 100.0, wide as f64, n, seeds.len() - n) }
/// How much the cells on the rolled strip differ from the cells in space with the same seeds: % of the skin that changes its cell
pub fn differ(j: &Job) -> f64 { let (strip, places) = crate::wrap::both(j); let mut rnd = crate::Rnd(99); let mut out = 0; let n = 4000; for _ in 0..n { let (q, p) = crate::wrap::any(j, &mut rnd); let near = |f: &dyn Fn(usize) -> f64| (0..strip.len()).min_by(|a, b| f(*a).total_cmp(&f(*b))).unwrap(); let a = near(&|i| { let x = (strip[i][0] - q[0]).abs(); let x = x.min(std::f64::consts::TAU - x); x * x + (strip[i][1] - q[1]).powi(2) }); let b = near(&|i| (0..3).map(|k| (places[i][k] - p[k]).powi(2)).sum::<f32>() as f64); if a != b { out += 1 } } out as f64 / n as f64 * 100.0 }
