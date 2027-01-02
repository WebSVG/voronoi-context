//! Balls of foam, the shape of the cells inside a wall, a lamp shade with graded cells, and a shelf: cargo run --release --bin more -- <file.json> <ball|inside|lamp|shelf|moods> [cells, for inside]
use shape_lab::*;
use std::f64::consts::TAU;
use voronoi_core::{exact::Exact, foam::{ball, deep, fill, spread, starts, Ball, Kind}, roll::{rolled, Cells, Job}};
fn object(w: f64, h: f64, form: [f64; 3], n: usize, small: f64, seed: u32) -> Exact {
    let (_, strip, s) = rolled(&Job { kind: 0, form, w, tall: h, open: true, bar: 2.0, wall: 1.6, face: 0, amount: 0.0, round: 0.6, error: 0.05, cells: Cells::Free { n, even: 4, small, seed } });
    Exact { kind: 0, w, h, form, open: true, sites: s.iter().map(|p| [p[0] / TAU, p[1] / strip.long]).collect(), bar: 2.0, wall: 1.6, gap: 0.0, round: 0.6, face: 0, amount: 0.0, name: "x".into() }
}
fn main() {
    let (to, what) = (std::env::args().nth(1).unwrap(), std::env::args().nth(2).unwrap());
    let mut out: Vec<String> = vec![];
    let mut say = |l: String| { println!("{l}"); out.push(l); };
    match what.as_str() {
        "ball" => for n in [25, 60, 120] { for seed in 1..3 {
            let s = ball(&Ball { r: 40.0, sites: spread(40.0, n, 12, seed), bar: 2.0, skin: 1.6, round: 0.6, name: "b".into() }).unwrap();
            let g = Grid::of(&s.mesh(0.1).0, 0.4); let p = print(&g);
            say(format!("{{\"n\":{n},\"seed\":{seed},\"cm3\":{:.1},\"full\":{:.3},\"air\":{:.3},\"far\":{:.4},\"reach\":{:.1},\"islands\":{}}}", g.volume() / 1000.0, g.volume() / (4.0 / 3.0 * 64000.0 * TAU / 2.0), p.air, p.far, p.reach, p.islands));
        } },
        // each cell inside: how deep it is for its width. Points by chance in the unrolled wall, each belongs to the nearest centre
        "inside" => { let n: usize = std::env::args().nth(3).map_or(90, |v| v.parse().unwrap()); let wide = (TAU / 2.0 * 6400.0 / n as f64).sqrt(); for d in [6.8f64, 8.0, 10.0, 12.0, 14.0, 17.0, 20.0, 24.0, 28.0] {
            let e = object(80.0, 80.0, [1.0, 1.0, 0.0], n, 0.0, 1);
            let full = starts(&e) * 1.2; let l = fill(&e, d.max(full), 1).unwrap();
            // the same unrolled wall as in the engine, in mm at the outside
            let size = [TAU * 40.0, 80.0];
            let p: Vec<[f64; 3]> = l.iter().map(|p| [p[0] * size[0], p[1] * size[1], p[2] * (d / full).min(1.0)]).collect();
            let (mut dice, mut c, mut lo, mut hi) = (Dice(5), vec![0usize; p.len()], vec![[1e9f64; 3]; p.len()], vec![[-1e9f64; 3]; p.len()]);
            let total = 1_500_000;
            for _ in 0..total { let q = [dice.next() * size[0], dice.next() * size[1], dice.next() * d]; let far = |a: &[f64; 3]| { let mut x = a[0] - q[0]; x -= (x / size[0]).round() * size[0]; x * x + (a[1] - q[1]).powi(2) + (a[2] - q[2]).powi(2) };
                let i = (0..p.len()).min_by(|a, b| far(&p[*a]).total_cmp(&far(&p[*b]))).unwrap(); c[i] += 1; for k in 1..3 { lo[i][k] = lo[i][k].min(q[k]); hi[i][k] = hi[i][k].max(q[k]); } }
            let vol = size[0] * size[1] * d / total as f64;
            let inside: Vec<usize> = (n..p.len()).filter(|i| c[*i] > 50).collect();
            let mut shape: Vec<f64> = inside.iter().map(|&i| { let t = hi[i][2] - lo[i][2]; t / (c[i] as f64 * vol / t * 1.5).sqrt() }).collect(); shape.sort_by(f64::total_cmp);
            // whole: reaches neither the outer nor the inner skin
            let whole = inside.iter().filter(|&&i| hi[i][2] < d - 1.6).count();
            say(format!("{{\"depth\":{d},\"widths\":{:.2},\"below\":{},\"whole\":{whole},\"shape\":{:.2}}}", d / wide, inside.len(), shape.get(shape.len() / 2).copied().unwrap_or(0.0)));
        } },
        "lamp" => for (name, small) in [("even", 0.0), ("smaller below", 1.0), ("smaller above", -1.0)] { for (kind, d) in [(Kind::Net, 1.6), (Kind::Double, 8.0), (Kind::Foam, 12.0)] {
            let e = object(120.0, 130.0, [1.0, 0.7, 0.05], 160, small, 1);
            let g = Grid::of(&deep(&e, d, 1, Some(kind)).unwrap().0.mesh(0.1).0, 0.4); let (l, b) = light(&g, 22.0, 8);
            say(format!("{{\"cells\":\"{name}\",\"kind\":\"{kind:?}\",\"depth\":{d},\"cm3\":{:.1},\"light\":{l:.3},\"bands\":{b:.2?}}}", g.volume() / 1000.0));
        } },
        // one shade with three insides, for the plan light-objects
        "moods" => for (name, kind, d) in [("clear", Kind::Net, 1.4), ("soft", Kind::Double, 10.8), ("glow", Kind::Foam, 21.8)] { for seed in 1..4 {
            let mut e = object(120.0, 90.0, [1.0, 0.75, 0.0], 150, 0.0, seed); e.bar = 1.6; e.wall = 1.4;
            let (s, got) = deep(&e, d, seed, Some(kind)).unwrap(); let g = Grid::of(&s.mesh(0.1).0, 0.4); let (l, _) = light(&g, 22.0, 8);
            say(format!("{{\"name\":\"{name}\",\"kind\":\"{got:?}\",\"depth\":{d},\"seed\":{seed},\"cm3\":{:.1},\"light\":{l:.3}}}", g.volume() / 1000.0));
        } },
        // a shelf 120 × 60 mm on two edges, pressed in the middle along a line. Same plastic as a closed plate
        _ => { let h = 0.75; let n = [160usize, 80, 8]; let share = 0.45;
            let bend = |f: &[f32], n: [usize; 3]| press(n, f, h, |p| if p[2] == 0 && (p[0] <= 2 || p[0] + 2 >= n[0]) { [None, Some(0.0), Some(0.0)] } else if p[2] == n[2] && p[0].abs_diff(n[0] / 2) <= 1 { [Some(0.0), None, Some(-1.0)] } else { [None; 3] }, |p| { let x = (p[0] as f64 / n[0] as f64 * 2.0 - 1.0).abs(); [0.0, 0.0, -(1.0 - 1.5 * x * x + 0.5 * x * x * x)] }).0;
            let full = bend(&vec![1.0; n.iter().product()], n);
            for t in [2usize, 4, 6, 8] { let m = [n[0], n[1], t]; say(format!("{{\"name\":\"closed\",\"mm\":{},\"weight\":{},\"stiff\":{:.4}}}", t as f64 * h, t as f64 / 8.0, bend(&vec![1.0; m.iter().product()], m) / full)); }
            for seed in 1..4u32 { let mut dice = Dice(seed * 7919); let mut s: Vec<[f64; 2]> = vec![]; while s.len() < 32 { let b = (0..12).map(|_| [dice.next() * 120.0, dice.next() * 60.0]).max_by(|a, b| { let f = |p: &[f64; 2]| s.iter().map(|q| (p[0] - q[0]).hypot(p[1] - q[1])).fold(1e9, f64::min); f(a).total_cmp(&f(b)) }).unwrap(); s.push(b); }
                let far: Vec<f64> = (0..n[0] * n[1]).map(|i| { let p = [((i % n[0]) as f64 + 0.5) * h, ((i / n[0]) as f64 + 0.5) * h]; if p[0].min(p[1]).min(120.0 - p[0]).min(60.0 - p[1]) < 2.0 { return -9.0; } let d = |q: &[f64; 2]| (p[0] - q[0]).powi(2) + (p[1] - q[1]).powi(2); let a = (0..s.len()).min_by(|a, b| d(&s[*a]).total_cmp(&d(&s[*b]))).unwrap(); (0..s.len()).filter(|k| *k != a).map(|k| (d(&s[k]) - d(&s[a])) / 2.0 / (s[k][0] - s[a][0]).hypot(s[k][1] - s[a][1])).fold(1e9, f64::min) }).collect();
                let make = |b: f64| -> Vec<f32> { far.iter().map(|d| ((b / 2.0 - d) / h + 0.5).clamp(0.0, 1.0) as f32).collect() }; let (mut a, mut b) = (0.0, 20.0); for _ in 0..30 { let m = (a + b) / 2.0; if make(m).iter().sum::<f32>() / (far.len() as f32) < share { a = m } else { b = m } }
                let f: Vec<f32> = make(b).repeat(8); say(format!("{{\"name\":\"voronoi\",\"mm\":6,\"weight\":{share},\"bar\":{b:.2},\"stiff\":{:.4}}}", bend(&f, n) / full)); }
        }
    }
    std::fs::write(to, format!("[\n{}\n]\n", out.join(",\n"))).unwrap();
}
