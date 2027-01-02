//! Foam in the wall of a vase, as today, with settled seeds, and from dry to wet: cargo run --release -- sizes | <folder>
//! The engine gets other seeds and other bars, its code is not touched
use std::{f64::consts::TAU, fmt::Write as _, time::Instant};
use voronoi_core::{exact::Exact, foam::{deepest, fill, starts, wall}, roll::{rolled, Cells, Job}, Mesh};
type P3 = [f64; 3];
fn vase(w: f64, h: f64, form: P3, n: usize, bar: f64, round: f64) -> (Exact, f64) {
    let (_, strip, s) = rolled(&Job { kind: 1, form, w, tall: h, open: false, bar: 2.0, wall: 1.6, face: 0, amount: 0.0, round: 0.6, error: 0.05, cells: Cells::Free { n, even: 4, small: 0.0, seed: 1 } });
    (Exact { kind: 1, w, h, form, open: false, sites: s.iter().map(|p| [p[0] / TAU, p[1] / strip.long]).collect(), bar, wall: 1.6, gap: 0.0, round, face: 0, amount: 0.0, name: "x".into() }, strip.long)
}
/// the unrolled wall in mm. The engine keeps it to itself: without bars foam starts at 1.45 widths of a cell
fn size_of(e: &Exact, long: f64) -> ([f64; 2], f64) {
    let w = starts(&Exact { sites: e.sites.clone(), name: String::new(), bar: 0.0, wall: 0.0, ..*e }) / 1.45;
    let x = (w * w * e.sites.len() as f64 * TAU / long).sqrt();
    ([x, x * long / TAU], w)
}
/// the nearest seed for every point of a grid in the wall. Seeds are sorted into columns, so that only near ones are looked at
fn owners(p: &[P3], m: [f64; 2], depth: f64, step: f64, mut each: impl FnMut(usize, P3)) {
    let n = [(m[0] / step) as usize, (m[1] / step) as usize, (depth / step).ceil() as usize + 1];
    let wide = (m[0] * m[1] * depth / p.len() as f64).cbrt() * 2.0;
    let k = [((m[0] / wide) as usize).max(3), ((m[1] / wide) as usize).max(1)];
    let mut bin = vec![vec![]; k[0] * k[1]];
    for (i, q) in p.iter().enumerate() { bin[((q[0] / m[0] * k[0] as f64) as usize).min(k[0] - 1) + k[0] * ((q[1] / m[1] * k[1] as f64).max(0.0) as usize).min(k[1] - 1)].push(i); }
    for a in 0..n[0] { for b in 0..n[1] {
        let (x, y) = ((a as f64 + 0.5) / n[0] as f64 * m[0], (b as f64 + 0.5) / n[1] as f64 * m[1]);
        let (ca, cb) = ((x / m[0] * k[0] as f64) as usize, (y / m[1] * k[1] as f64) as usize);
        let near: Vec<usize> = [k[0] - 1, 0, 1].iter().flat_map(|d| (cb.saturating_sub(1)..=(cb + 1).min(k[1] - 1)).map(move |j| ((ca + d) % k[0], j))).flat_map(|(i, j)| bin[i + k[0] * j].iter().copied()).collect();
        for c in 0..n[2] { let z = c as f64 / (n[2] - 1) as f64 * depth; let (mut best, mut who) = (f64::MAX, 0);
            for &i in &near { let q = p[i]; let mut d = x - q[0]; d -= (d / m[0]).round() * m[0]; let d = d * d + (y - q[1]).powi(2) + (z - q[2]).powi(2); if d < best { best = d; who = i; } }
            each(who, [x, y, z]); }
    } }
}
/// each seed below the net moves to the middle of its cell, again and again
fn settle(p: &mut [P3], net: usize, m: [f64; 2], depth: f64, first: f64, wide: f64) {
    for _ in 0..25 {
        let mut s = vec![[0.0; 4]; p.len()]; let q = p.to_vec();
        owners(&q, m, depth, wide / 9.0, |i, g| { let mut d = g[0] - q[i][0]; d -= (d / m[0]).round() * m[0]; for (k, v) in [d, g[1] - q[i][1], g[2] - q[i][2], 1.0].iter().enumerate() { s[i][k] += v; } });
        for i in net..p.len() { let [x, y, z, n] = s[i]; if n > 0.0 { p[i] = [(p[i][0] + x / n).rem_euclid(m[0]), p[i][1] + y / n, (p[i][2] + z / n).clamp(first, depth)]; } }
    }
}
/// whole cells, and how much the cells below the net differ in size
fn count(p: &[P3], net: usize, m: [f64; 2], depth: f64, wide: f64) -> (usize, f64) {
    let (mut out, mut vol) = (vec![false; p.len()], vec![0.0; p.len()]);
    owners(p, m, depth, wide / 14.0, |i, g| { vol[i] += 1.0; if g[2] < 1e-9 || g[2] > depth - 1e-9 { out[i] = true; } });
    let v = &vol[net..]; let a = v.iter().sum::<f64>() / v.len() as f64; let sd = (v.iter().map(|x| (x - a).powi(2)).sum::<f64>() / v.len() as f64).sqrt();
    (out.iter().filter(|o| !**o).count(), sd / a)
}
fn cm3(m: &Mesh) -> f64 { m.idx.chunks_exact(3).map(|t| { let p = [0, 1, 2].map(|k| { let i = t[k] as usize * 3; [0, 1, 2].map(|e| m.pos[i + e] as f64) }); (p[0][0] * (p[1][1] * p[2][2] - p[1][2] * p[2][1]) - p[0][1] * (p[1][0] * p[2][2] - p[1][2] * p[2][0]) + p[0][2] * (p[1][0] * p[2][1] - p[1][1] * p[2][0])) / 6000.0 }).sum() }
fn save(m: &Mesh, file: &str) { let mut o: Vec<u8> = vec![]; for v in [m.pos.len() / 3, m.idx.len()] { o.extend((v as u32).to_le_bytes()); } for v in &m.pos { o.extend(v.to_le_bytes()); } for q in m.nor.chunks_exact(4) { for v in &q[..3] { o.extend((*v as f32 / 127.0).to_le_bytes()); } } for v in &m.idx { o.extend(v.to_le_bytes()); } std::fs::write(file, o).unwrap(); }
fn main() {
    let to = std::env::args().nth(1).expect("sizes, or a folder");
    if to == "sizes" {
        for (w, h, form) in [(110.0, 150.0, [0.72, 0.5, 0.34]), (110.0, 150.0, [0.72, 0.7, 0.34]), (130.0, 150.0, [0.72, 0.6, 0.34]), (140.0, 180.0, [0.72, 0.6, 0.34])] { for n in [90, 150, 200, 300] { let (e, long) = vase(w, h, form, n, 2.0, 0.6); let (_, wide) = size_of(&e, long);
            println!("{w} x {h} {form:?} {n} cells: {wide:.1} mm wide, foam from {:.1} ({:.2}), deepest {:.1} ({:.2})", starts(&e), starts(&e) / wide, deepest(&e), deepest(&e) / wide); } }
        return;
    }
    let a: Vec<f64> = std::env::args().skip(2).map(|x| x.parse().unwrap()).collect();
    let (w, h, neck, n, depth) = (a[0], a[1], a[2], a[3] as usize, a[4]); let form = [0.72, neck, 0.34];
    let (e, long) = vase(w, h, form, n, 2.0, 0.6); let (m, wide) = size_of(&e, long);
    let today = fill(&e, depth, 1).unwrap(); let first = (0.65 * wide).max(2.0 * 1.6 + 3.0 * 2.0);
    let t = Instant::now(); let mut s: Vec<P3> = today.iter().map(|p| [p[0] * m[0], p[1] * m[1], p[2]]).collect(); let mm = s.clone();
    settle(&mut s, n, m, depth, first, wide); let took = t.elapsed().as_secs_f64();
    let settled: Vec<P3> = s.iter().map(|p| [p[0] / m[0], p[1] / m[1], p[2]]).collect();
    println!("{w} x {h} mm, neck {neck}, {n} cells {wide:.1} mm wide, {depth} mm deep = {:.2} widths, foam from {:.1}, deepest {:.1}, {} cells in all, settling took {took:.1} s", depth / wide, starts(&e), deepest(&e), today.len());
    let mut json = String::new();
    for (name, seeds, flat, bar, round) in [("today", &today, &mm, 2.0, 0.6), ("settled", &settled, &s, 2.0, 0.6), ("dry", &today, &mm, 1.2, 0.15), ("wet", &today, &mm, 2.8, 1.0), ("both", &settled, &s, 1.2, 0.15)] {
        let (e, _) = vase(w, h, form, n, bar, round); let (whole, uneven) = count(flat, n, m, depth, wide);
        match wall(&e, depth, seeds) { Ok(x) => { let (g, f) = x.mesh(0.08); save(&g, &format!("{to}/{name}.mesh")); let _ = f; println!("{name}: bar {bar}, round {round}, {whole} whole, sizes differ {:.0} %, {} openings, {} windows, {:.1} cm3, open edges {}", uneven * 100.0, x.openings, x.windows, cm3(&g), x.open_edges()); let _ = write!(json, "{}{{\"name\":\"{name}\",\"bar\":{bar},\"round\":{round},\"whole\":{whole},\"uneven\":{uneven:.3},\"openings\":{},\"windows\":{},\"cm3\":{:.1}}}", if json.is_empty() { "" } else { ",\n" }, x.openings, x.windows, cm3(&g)); } Err(x) => println!("{name}: {x}") }
    }
    std::fs::write(format!("{to}/vase.json"), format!("[{json}]\n")).unwrap();
}
