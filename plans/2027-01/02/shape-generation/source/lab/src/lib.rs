//! Counts on small cubes (voxels) instead of formulas, so that the engine is checked by something that doesn't share its code.
use voronoi_core::Mesh;
pub const THREADS: usize = 8;

/// cubes of one size. The first index is x, then y, then z
pub struct Grid { pub n: [usize; 3], pub h: f64, pub o: [f64; 3], pub on: Vec<bool> }
impl Grid {
    pub fn at(&self, x: usize, y: usize, z: usize) -> usize { x + self.n[0] * (y + self.n[1] * z) }
    pub fn volume(&self) -> f64 { self.on.iter().filter(|v| **v).count() as f64 * self.h.powi(3) }
    /// a closed mesh, by counting how often a line along x goes in and out
    pub fn of(m: &Mesh, h: f64) -> Grid {
        let (mut a, mut b) = ([f64::MAX; 3], [f64::MIN; 3]);
        for p in m.pos.chunks_exact(3) { for k in 0..3 { a[k] = a[k].min(p[k] as f64); b[k] = b[k].max(p[k] as f64); } }
        // an even number of cubes, and the object in the middle of them
        let n = [0, 1, 2].map(|k| { let c = ((b[k] - a[k]) / h - 1e-3).ceil() as usize; c + c % 2 });
        let o = [0, 1, 2].map(|k| if k == 2 { a[k] } else { (a[k] + b[k] - n[k] as f64 * h) / 2.0 });
        let mut hits: Vec<Vec<f32>> = vec![vec![]; n[1] * n[2]];
        for t in m.idx.chunks_exact(3) {
            let p = [0, 1, 2].map(|k| { let i = t[k] as usize * 3; [0, 1, 2].map(|e| m.pos[i + e] as f64) });
            let r = |k: usize, s: f64| { let (lo, hi) = (p.iter().map(|q| q[k]).fold(f64::MAX, f64::min), p.iter().map(|q| q[k]).fold(f64::MIN, f64::max)); let f = |v: f64| (v - o[k] - s) / h - 0.5; ((f(lo).ceil().max(0.0)) as usize, f(hi).floor()) };
            // a hair beside the middle, so that no line meets a corner
            let (sy, sz) = (1.37e-4, 2.11e-4);
            let ((y0, y1), (z0, z1)) = (r(1, sy), r(2, sz));
            if y1 < 0.0 || z1 < 0.0 { continue; }
            for z in z0..=(z1 as usize).min(n[2] - 1) { for y in y0..=(y1 as usize).min(n[1] - 1) {
                let (py, pz) = (o[1] + (y as f64 + 0.5) * h + sy, o[2] + (z as f64 + 0.5) * h + sz);
                let e = |a: [f64; 3], b: [f64; 3]| (b[1] - a[1]) * (pz - a[2]) - (b[2] - a[2]) * (py - a[1]);
                let (w0, w1, w2) = (e(p[1], p[2]), e(p[2], p[0]), e(p[0], p[1]));
                if (w0 > 0.0 && w1 > 0.0 && w2 > 0.0) || (w0 < 0.0 && w1 < 0.0 && w2 < 0.0) { let s = w0 + w1 + w2; hits[y + n[1] * z].push(((w0 * p[0][0] + w1 * p[1][0] + w2 * p[2][0]) / s) as f32); }
            } }
        }
        let mut g = Grid { n, h, o, on: vec![false; n[0] * n[1] * n[2]] };
        for z in 0..n[2] { for y in 0..n[1] {
            let l = &mut hits[y + n[1] * z];
            l.sort_by(f32::total_cmp);
            for c in l.chunks_exact(2) { for x in 0..n[0] { let px = o[0] + (x as f64 + 0.5) * h; if px >= c[0] as f64 && px < c[1] as f64 { g.on[x + n[0] * (y + n[1] * z)] = true; } } }
        } }
        g
    }
    /// half as many cubes each way, with the share that is filled
    pub fn half(&self) -> ([usize; 3], Vec<f32>) {
        let n = self.n.map(|v| v.div_ceil(2));
        let mut f = vec![0f32; n[0] * n[1] * n[2]];
        for z in 0..self.n[2] { for y in 0..self.n[1] { for x in 0..self.n[0] { if self.on[self.at(x, y, z)] { f[x / 2 + n[0] * (y / 2 + n[1] * (z / 2))] += 0.125; } } } }
        (n, f)
    }
}

/// what hangs in the air when it is printed upwards, layer by layer
#[derive(Debug, Default, Clone)]
pub struct Print {
    /// share of all layers that lies more than 45° outside the layer below
    pub air: f64,
    /// the same, only places further than 5 mm from anything below, the middle of a bridge over 10 mm
    pub far: f64,
    /// the furthest place from something that holds it, in mm
    pub reach: f64,
    /// pieces that begin in the air without touching anything in their layer
    pub islands: usize,
}
pub fn print(g: &Grid) -> Print {
    let [nx, ny, nz] = g.n;
    let (mut all, mut air, mut far, mut reach, mut islands) = (0usize, 0usize, 0usize, 0f64, 0usize);
    for z in 1..nz {
        let (now, low) = (&g.on[nx * ny * z..nx * ny * (z + 1)], &g.on[nx * ny * (z - 1)..nx * ny * z]);
        let near = |i: usize, l: &mut Vec<(usize, f64)>| { l.clear(); let (x, y) = ((i % nx) as i64, (i / nx) as i64); for dy in -1..=1i64 { for dx in -1..=1i64 { let (a, b) = (x + dx, y + dy); if (dx != 0 || dy != 0) && a >= 0 && b >= 0 && a < nx as i64 && b < ny as i64 { l.push(((a + b * nx as i64) as usize, ((dx * dx + dy * dy) as f64).sqrt())); } } } };
        let mut d = vec![f64::MAX; nx * ny];
        let (mut l, mut heap) = (vec![], std::collections::VecDeque::new());
        for i in 0..nx * ny { if now[i] { all += 1; near(i, &mut l); if low[i] || l.iter().any(|q| low[q.0]) { d[i] = 0.0; heap.push_back(i); } } }
        while let Some(i) = heap.pop_front() { near(i, &mut l); for &(j, s) in &l { if now[j] && d[i] + s < d[j] - 1e-9 { d[j] = d[i] + s; heap.push_back(j); } } }
        for i in 0..nx * ny { if now[i] && d[i] > 0.0 { air += 1; if d[i] == f64::MAX { continue; } let mm = d[i] * g.h; if mm > 5.0 { far += 1; } reach = reach.max(mm); } }
        // pieces without any hold
        for i in 0..nx * ny { if now[i] && d[i] == f64::MAX { let mut s = vec![i]; d[i] = -1.0; let mut c = 0; while let Some(q) = s.pop() { c += 1; near(q, &mut l); for &(j, _) in &l { if now[j] && d[j] == f64::MAX { d[j] = -1.0; s.push(j); } } } if c > 2 { islands += 1; } } }
    }
    Print { air: air as f64 / all as f64, far: far as f64 / all as f64, reach, islands }
}

pub struct Dice(pub u32);
impl Dice { pub fn next(&mut self) -> f64 { self.0 ^= self.0 << 13; self.0 ^= self.0 >> 17; self.0 ^= self.0 << 5; self.0 as f64 / 4294967296.0 } }

/// Direct light from a bulb of radius `bulb` in the middle: share of the rays towards the side that get out, in `bins` bands from below to above
pub fn light(g: &Grid, bulb: f64, bins: usize) -> (f64, Vec<f64>) {
    let (mut dice, mut all, mut out) = (Dice(7), vec![0usize; bins], vec![0usize; bins]);
    let mid = [0, 1, 2].map(|k| g.o[k] + g.n[k] as f64 * g.h / 2.0);
    for _ in 0..200_000 {
        let mut dir = || loop { let p = [0; 3].map(|_| dice.next() * 2.0 - 1.0); let l = (p[0] * p[0] + p[1] * p[1] + p[2] * p[2]).sqrt(); if l <= 1.0 && l > 1e-3 { return p.map(|v| v / l); } };
        let (s, d) = (dir(), dir());
        let d = if s[0] * d[0] + s[1] * d[1] + s[2] * d[2] < 0.0 { d.map(|v| -v) } else { d };
        let mut p = [0, 1, 2].map(|k| mid[k] + s[k] * bulb);
        let mut hit = false;
        loop {
            for k in 0..3 { p[k] += d[k] * g.h * 0.5; }
            let c = [0, 1, 2].map(|k| ((p[k] - g.o[k]) / g.h).floor());
            if c[2] < 0.0 || c[2] >= g.n[2] as f64 { break; }
            if (0..2).any(|k| c[k] < 0.0 || c[k] >= g.n[k] as f64) { let b = ((c[2] / g.n[2] as f64) * bins as f64) as usize; all[b] += 1; if !hit { out[b] += 1; } break; }
            if g.on[g.at(c[0] as usize, c[1] as usize, c[2] as usize)] { hit = true; }
        }
    }
    (out.iter().sum::<usize>() as f64 / all.iter().sum::<usize>() as f64, (0..bins).map(|b| out[b] as f64 / all[b].max(1) as f64).collect())
}

/// stiffness of a cube with the edge 1, E = 1
fn cube(nu: f64) -> [[f64; 24]; 24] {
    let c = 1.0 / ((1.0 + nu) * (1.0 - 2.0 * nu));
    let mut d = [[0.0; 6]; 6];
    for i in 0..3 { for j in 0..3 { d[i][j] = c * if i == j { 1.0 - nu } else { nu }; } d[i + 3][i + 3] = c * (1.0 - 2.0 * nu) / 2.0; }
    let mut k = [[0.0; 24]; 24];
    let q = [0.5 - 0.5 / 3f64.sqrt(), 0.5 + 0.5 / 3f64.sqrt()];
    for &x in &q { for &y in &q { for &z in &q {
        let mut b = [[0.0; 24]; 6];
        for a in 0..8 {
            let s = [a & 1, a >> 1 & 1, a >> 2 & 1];
            let f = |k: usize, v: f64| if s[k] == 1 { v } else { 1.0 - v };
            let g = |k: usize| if s[k] == 1 { 1.0 } else { -1.0 };
            let n = [g(0) * f(1, y) * f(2, z), f(0, x) * g(1) * f(2, z), f(0, x) * f(1, y) * g(2)];
            for e in 0..3 { b[e][a * 3 + e] = n[e]; }
            b[3][a * 3] = n[1]; b[3][a * 3 + 1] = n[0]; b[4][a * 3 + 1] = n[2]; b[4][a * 3 + 2] = n[1]; b[5][a * 3] = n[2]; b[5][a * 3 + 2] = n[0];
        }
        for i in 0..24 { for j in 0..24 { let mut s = 0.0; for a in 0..6 { for e in 0..6 { s += b[a][i] * d[a][e] * b[e][j]; } } k[i][j] += s / 8.0; } }
    } } }
    k
}
/// Force for a given move, E = 1. `hold` gives for each corner of the cubes (in numbers of corners) the wanted moves.
/// The answer is the force of all corners with a move that is not 0, times that move: twice the energy
pub fn press(n: [usize; 3], f: &[f32], h: f64, hold: impl Fn([usize; 3]) -> [Option<f64>; 3], guess: impl Fn([usize; 3]) -> [f64; 3]) -> (f64, usize) {
    let m = n.map(|v| v + 1);
    let node = |x: usize, y: usize, z: usize| x + m[0] * (y + m[1] * z);
    let mut id = vec![u32::MAX; m[0] * m[1] * m[2]];
    let on = |v: f32| v > 0.05;
    for z in 0..n[2] { for y in 0..n[1] { for x in 0..n[0] { if on(f[x + n[0] * (y + n[1] * z)]) { for a in 0..8 { id[node(x + (a & 1), y + (a >> 1 & 1), z + (a >> 2 & 1))] = 0; } } } } }
    let (mut c, mut place) = (0u32, vec![]);
    for z in 0..m[2] { for y in 0..m[1] { for x in 0..m[0] { let i = node(x, y, z); if id[i] == 0 { id[i] = c; c += 1; place.push([x, y, z]); } } } }
    let k = cube(0.35);
    let k32: Vec<[[f64; 24]; 3]> = (0..8).map(|a| [0, 1, 2].map(|e| k[a * 3 + e].map(|v| v * h))).collect();
    // for each corner its cubes: the filled share, and their eight corners
    let mut cubes: Vec<(f64, [u32; 8])> = vec![];
    let mut of = vec![[u32::MAX; 8]; c as usize];
    for z in 0..n[2] { for y in 0..n[1] { for x in 0..n[0] { let v = f[x + n[0] * (y + n[1] * z)]; if on(v) {
        let l = [0, 1, 2, 3, 4, 5, 6, 7].map(|a: usize| id[node(x + (a & 1), y + (a >> 1 & 1), z + (a >> 2 & 1))]);
        for a in 0..8 { of[l[a] as usize][a] = cubes.len() as u32; }
        cubes.push((v as f64, l));
    } } } }
    let wants: Vec<[Option<f64>; 3]> = place.iter().map(|p| hold(*p)).collect();
    let free: Vec<f64> = wants.iter().flatten().map(|w| if w.is_some() { 0.0 } else { 1.0 }).collect();
    let mut u: Vec<f64> = place.iter().zip(&wants).flat_map(|(p, w)| { let g = guess(*p); [0, 1, 2].map(|d| w[d].unwrap_or(g[d])) }).collect();
    let size = c as usize * 3;
    let part = (c as usize).div_ceil(THREADS);
    let mul = |v: &[f64], out: &mut [f64], all: bool| std::thread::scope(|s| { for (q, o) in out.chunks_mut(part * 3).enumerate() { let (cubes, of, k32, free) = (&cubes, &of, &k32, &free); s.spawn(move || for (w, r) in o.chunks_exact_mut(3).enumerate() {
        let i = q * part + w;
        let mut t = [0f64; 3];
        for a in 0..8 { let e = of[i][a]; if e == u32::MAX { continue; } let (den, l) = &cubes[e as usize];
            let mut x = [0f64; 24]; for b in 0..8 { let j = l[b] as usize * 3; x[b * 3] = v[j]; x[b * 3 + 1] = v[j + 1]; x[b * 3 + 2] = v[j + 2]; }
            for d in 0..3 { let row = &k32[a][d]; let mut s = 0f64; for b in 0..24 { s += row[b] * x[b]; } t[d] += s * den; } }
        for d in 0..3 { r[d] = if all { t[d] } else { t[d] * free[i * 3 + d] }; }
    }); } });
    let dot = |a: &[f64], b: &[f64]| a.iter().zip(b).map(|(x, y)| x * y).sum::<f64>();
    let diag: Vec<f64> = (0..c as usize).flat_map(|i| { let mut t = [0f64; 3]; for a in 0..8 { let e = of[i][a]; if e != u32::MAX { for d in 0..3 { t[d] += k32[a][d][a * 3 + d] * cubes[e as usize].0; } } } t }).collect();
    let (mut r, mut q) = (vec![0f64; size], vec![0f64; size]);
    mul(&u, &mut r, false);
    for v in &mut r { *v = -*v; }
    let mut z: Vec<f64> = r.iter().zip(&diag).map(|(a, b)| a / b).collect();
    let mut p = z.clone();
    let mut rz = dot(&r, &z);
    // each step takes a * rz off the energy. Done when 300 steps together took less than 0.1 % of it
    let (mut steps, mut won) = (0, 0.0);
    let mut energy = { mul(&u, &mut q, true); dot(&u, &q) };
    while steps < 12_000 {
        mul(&p, &mut q, false);
        let a = rz / dot(&p, &q);
        for i in 0..size { u[i] += a * p[i]; r[i] -= a * q[i]; z[i] = r[i] / diag[i]; }
        energy -= a * rz;
        won += a * rz;
        let new = dot(&r, &z);
        let b = new / rz;
        for i in 0..size { p[i] = z[i] + b * p[i]; }
        rz = new;
        steps += 1;
        if steps % 300 == 0 { if won < energy * 1e-3 { break; } won = 0.0; }
    }
    mul(&u, &mut q, true);
    (dot(&u, &q), steps)
}
