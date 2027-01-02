//! One round wall, 80 mm wide and 80 high, as one net, two nets and foam at many depths: cargo run --release --bin wall -- <file.json>
use shape_lab::*;
use std::f64::consts::TAU;
use voronoi_core::{exact::Exact, foam::{deep, fill, limits, starts, Kind}, roll::{rolled, Cells, Job}, Mesh};
fn sides(g: &Grid) -> (f64, f64, usize) {
    let (n, f) = g.half();
    let h = g.h * 2.0;
    let mid = [n[0] as f64 / 2.0, n[1] as f64 / 2.0];
    // pressed from above between two plates that hold it
    let top = press(n, &f, h, |p| if p[2] == 0 { [Some(0.0); 3] } else if p[2] == n[2] { [Some(0.0), Some(0.0), Some(-1.0)] } else { [None; 3] }, |p| [0.0, 0.0, -(p[2] as f64) / n[2] as f64]).0;
    // squeezed from the side between two bars 8 mm wide, by 1 mm. The first guess is a ring that turns oval
    let (side, steps) = press(n, &f, h, |p| { let d = (1.0 / h).ceil() as usize; if (p[1] as f64 - mid[1]).abs() * h > 4.0 { return [None; 3]; } let w = if p[0] <= d { 0.5 } else if p[0] + d >= n[0] { -0.5 } else { return [None; 3] }; [Some(w), Some(0.0), Some(0.0)] },
        |p| { let (x, y) = (p[0] as f64 - mid[0], p[1] as f64 - mid[1]); let a = y.atan2(x); let (r, t) = (-0.5 * (2.0 * a).cos(), 0.25 * (2.0 * a).sin()); [r * a.cos() - t * a.sin(), r * a.sin() + t * a.cos(), 0.0] });
    (top, side, steps)
}
fn tube(r: f64, t: f64, tall: f64) -> Mesh {
    let (k, mut m) = (180u32, Mesh::default());
    for i in 0..k { let (s, c) = (i as f64 / k as f64 * TAU).sin_cos(); for (q, z) in [(r, 0.0), (r, tall), (r - t, tall), (r - t, 0.0)] { m.pos.extend([q * c, q * s, z].map(|v| v as f32)); } }
    for i in 0..k { let j = (i + 1) % k; for e in 0..4 { let (a, b, c, d) = (i * 4 + e, j * 4 + e, j * 4 + (e + 1) % 4, i * 4 + (e + 1) % 4); m.idx.extend([a, b, c, a, c, d]); } }
    m
}
fn main() {
    let to = std::env::args().nth(1).expect("a file");
    let only = std::env::args().nth(2);
    let (w, h, n, bar, wall) = (80.0, 80.0, 90, 2.0, 1.6);
    let mut out = vec![];
    let fine = if only.as_deref() == Some("fine") { 0.25 } else { 0.4 };
    let mut note = |name: &str, kind: &str, depth: f64, m: &Mesh, more: String| {
        let g = Grid::of(m, fine);
        let p = print(&g);
        let (l, _) = light(&g, 10.0, 8);
        let (top, side, steps) = sides(&g);
        let line = format!("{{\"name\":\"{name}\",\"kind\":\"{kind}\",\"depth\":{depth:.1},\"cm3\":{:.2},\"light\":{l:.3},\"air\":{:.4},\"far\":{:.4},\"reach\":{:.1},\"islands\":{},\"top\":{top:.3},\"side\":{side:.4},\"steps\":{steps}{more}}}", g.volume() / 1000.0, p.air, p.far, p.reach, p.islands);
        println!("{line}");
        out.push(line);
    };
    for t in if fine < 0.3 { vec![2.0, 4.0] } else { vec![0.8, 1.6, 2.4, 4.0, 6.0, 8.0] } { note("tube", "Solid", t, &tube(w / 2.0, t, h), String::new()); }
    for seed in if fine < 0.3 { 1..2 } else { 1..3u32 } {
        let form = [1.0, 1.0, 0.0];
        let (_, strip, s) = rolled(&Job { kind: 0, form, w, tall: h, open: true, bar, wall, face: 0, amount: 0.0, round: 0.6, error: 0.05, cells: Cells::Free { n, even: 4, small: 0.0, seed } });
        let e = Exact { kind: 0, w, h, form, open: true, sites: s.iter().map(|p| [p[0] / TAU, p[1] / strip.long]).collect(), bar, wall, gap: 0.0, round: 0.6, face: 0, amount: 0.0, name: "x".into() };
        let wide = (TAU / 2.0 * w * h / n as f64).sqrt();
        println!("a cell is {wide:.1} mm wide, Auto starts foam at {:.1}", starts(&e));
        for (kind, l) in [(Kind::Net, vec![1.6, 2.4, 4.0, 6.0, 8.0, 10.0, 14.0]), (Kind::Double, vec![5.0, 7.0, 9.0, 11.0, 14.0, 18.0]), (Kind::Foam, vec![6.8, 8.0, 10.0, 12.0, 14.0, 17.0, 20.0, 24.0, 28.0])] {
            let (a, b) = limits(&e, kind).unwrap();
            for d in l { if fine < 0.3 && ![4.0, 9.0, 14.0].contains(&d) { continue; } if d < a - 1e-9 || d > b { println!("{kind:?} {d}: only {a:.1} to {b:.1}"); continue; }
                let (s, _) = deep(&e, d, 1, Some(kind)).unwrap();
                let m = s.mesh(0.1).0;
                let below = if kind == Kind::Foam { fill(&e, d.max(starts(&e)), 1).map_or(0, |l| l.len() - n) } else { 0 };
                note(&format!("seed{seed}"), &format!("{kind:?}"), d, &m, format!(",\"wide\":{wide:.1},\"below\":{below},\"open\":{},\"windows\":{},\"triangles\":{}", s.openings, s.windows, m.idx.len() / 3)); }
        }
    }
    std::fs::write(to, format!("[\n{}\n]\n", out.join(",\n"))).unwrap();
}
