//! From which depth there is a whole cell in a wall of foam, for many objects, cells and bars: cargo run --release --bin whole
//! A cell is whole when it owns no place on the outer and none on the inner side of the wall. Widths are those of a cell of the net
use std::f64::consts::TAU;
use voronoi_core::{exact::Exact, foam::{deepest, fill, starts}, roll::{rolled, Cells, Job}};
fn main() {
    let shapes: [(&str, u32, f64, f64, [f64; 3], bool); 4] = [("vase", 1, 110.0, 150.0, [0.72, 0.5, 0.34], false), ("lamp", 2, 120.0, 100.0, [1.0, 0.5, 0.0], true), ("pot", 0, 80.0, 95.0, [0.93, 1.0, 0.0], false), ("tube", 0, 80.0, 80.0, [1.0, 1.0, 0.0], true)];
    let all: Vec<_> = shapes.iter().flat_map(|s| [(60, 2.0), (90, 2.0), (150, 2.0), (300, 2.0), (90, 1.0), (150, 4.0)].map(|c| (*s, c))).collect();
    std::thread::scope(|t| for part in all.chunks(all.len() / 8 + 1) { t.spawn(move || for &((name, kind, w, h, form, open), (n, bar)) in part { for seed in 1..4 {
        let (_, strip, s) = rolled(&Job { kind, form, w, tall: h, open, bar, wall: 1.6, face: 0, amount: 0.0, round: 0.6, error: 0.05, cells: Cells::Free { n, even: 4, small: 0.0, seed } });
        let e = Exact { kind, w, h, form, open, sites: s.iter().map(|p| [p[0] / TAU, p[1] / strip.long]).collect(), bar, wall: 1.6, gap: 0.0, round: 0.6, face: 0, amount: 0.0, name: "x".into() };
        let most = deepest(&e) * 0.999;
        let Ok(l) = fill(&e, most, seed) else { println!("{name} {n}: nothing fits"); continue };
        // the unrolled wall, in mm: m is fixed by the engine, and the area of a cell gives its width
        let first = starts(&e) - 0.8 * size_wide(&e); let deeper = l[e.sites.len()..].iter().map(|p| p[2]).fold(f64::MAX, f64::min);
        let m = size_of(&e); let wide = (m[0] * m[1] / n as f64).sqrt();
        let p: Vec<[f64; 3]> = l.iter().map(|p| [p[0] * m[0], p[1] * m[1], p[2]]).collect();
        let owners = |z: f64, p: &[[f64; 3]]| { let mut o = vec![false; p.len()]; let g = 160; for i in 0..g { for j in 0..g { let q = [(i as f64 + 0.5) / g as f64 * m[0], (j as f64 + 0.5) / g as f64 * m[1]];
            let far = |a: &[f64; 3]| { let mut x = a[0] - q[0]; x -= (x / m[0]).round() * m[0]; x * x + (a[1] - q[1]).powi(2) + (a[2] - z).powi(2) };
            let (mut best, mut k) = (f64::MAX, 0); for (i, a) in p.iter().enumerate() { let d = far(a); if d < best { best = d; k = i } } o[k] = true } } o };
        let count = |d: f64| { let p: Vec<_> = p.iter().filter(|p| p[2] <= d).copied().collect(); let (a, b) = (owners(0.0, &p), owners(d, &p)); ((0..p.len()).filter(|&i| !a[i] && !b[i]).count(), p.len()) };
        let at = |d: f64| if d > most { "-".into() } else { let (w, all) = count(d); format!("{w}/{all}") };
        let mut one = f64::NAN; let mut d = first; while d <= most { if count(d).0 > 0 { one = d; break } d += wide * 0.05 }
        println!("{name:5} {n:3} bar {bar} seed {seed}: wide {wide:5.1}, first {:.2}, most {:.2}, one whole from {:.2} = first + {:.2} | whole at first + .7 {} .85 {} .95 {} 1.05 {}", deeper / wide, most / wide, one / wide, (one - first) / wide, at(first + 0.7 * wide), at(first + 0.85 * wide), at(first + 0.95 * wide), at(first + 1.05 * wide));
    } }); });
}
/// starts() was without the 0.8 widths until 2 January 2027, and this program decided them
fn size_wide(e: &Exact) -> f64 { let m = size_of(e); (m[0] * m[1] / e.sites.len() as f64).sqrt() }
/// the unrolled wall in mm: the engine keeps it to itself, so it comes from where foam would start without bars
fn size_of(e: &Exact) -> [f64; 2] {
    let w = starts(&Exact { sites: e.sites.clone(), name: String::new(), bar: 0.0, wall: 0.0, ..*e }) / 1.45;
    let (_, strip, _) = rolled(&Job { kind: e.kind, form: e.form, w: e.w, tall: e.h, open: e.open, bar: e.bar, wall: e.wall, face: 0, amount: 0.0, round: 0.6, error: 0.05, cells: Cells::Own(vec![[0.5, 0.5]; 4]) });
    // area = wide² n, and height / width = long / a full turn
    let x = (w * w * e.sites.len() as f64 * TAU / strip.long).sqrt();
    [x, x * strip.long / TAU]
}
