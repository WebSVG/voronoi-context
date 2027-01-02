//! Triangles and stars through the engine as it is today: cargo run --release -- <folder>
use std::f64::consts::PI;
use voronoi_core::exact::{solid, Exact};
type P = [f64; 2];
/// every side moves in by d
fn inset(p: &[P], d: f64) -> Vec<P> {
    let n = p.len();
    (0..n).map(|i| {
        let (a, b, c) = (p[(i + n - 1) % n], p[i], p[(i + 1) % n]);
        let u = |a: P, b: P| { let l = (b[0] - a[0]).hypot(b[1] - a[1]); [(b[0] - a[0]) / l, (b[1] - a[1]) / l] };
        let (e, f) = (u(a, b), u(b, c));
        let (m, k) = ([-e[1], e[0]], [-f[1], f[0]]);
        let t = d / (1.0 + m[0] * k[0] + m[1] * k[1]);
        [b[0] + (m[0] + k[0]) * t, b[1] + (m[1] + k[1]) * t]
    }).collect()
}
fn main() {
    let to = std::env::args().nth(1).expect("a folder");
    let t0 = std::time::Instant::now();
    // around a vase: cell centres on the corners of a honeycomb give triangles
    let (n, m) = (11, 7);
    let mut sites = vec![];
    for j in 0..m { for i in 0..n * 2 { let up = (i + j) % 2; sites.push([(i as f64 + 0.5) / (n * 2) as f64, (j as f64 + if up == 1 { 1.0 / 3.0 } else { 2.0 / 3.0 }) / m as f64]); } }
    let count = sites.len();
    let s = solid(&Exact { kind: 1, w: 80.0, h: 120.0, form: [0.6, 0.5, 0.3], open: false, sites, bar: 2.0, wall: 2.4, gap: 0.0, round: 0.3, face: 0, amount: 0.0, name: "triangles".into() }).unwrap();
    let (c, f) = (s.counts(), s.step());
    println!("vase of triangles: {count} cells, {} faces, open edges {}, {:.2} MB, {:.0} ms", c.faces, s.open_edges(), f.len() as f64 / 1e6, t0.elapsed().as_secs_f64() * 1e3);
    std::fs::write(format!("{to}/vase-triangles.step"), f).unwrap();
    // flat plates of stars, at three angles
    for deg in [30.0f64, 45.0, 60.0] {
        let t0 = std::time::Instant::now();
        let (a, bar) = (16.0, 1.6);
        let (r, g) = (a / 2.0, (90.0 - deg).to_radians());
        let d = r * g.sin() / (PI - g - PI / 6.0).sin();
        let (w, h) = (a * 6.0, a * 3f64.sqrt() / 2.0 * 7.0);
        let mut cells: Vec<Vec<P>> = vec![];
        let put = |p: Vec<P>, cells: &mut Vec<Vec<P>>| { let q = inset(&p, bar / 2.0); if q.iter().all(|v| v[0] > 2.0 && v[1] > 2.0 && v[0] < w - 2.0 && v[1] < h - 2.0) { cells.push(q); } };
        for j in 0..9 { for i in 0..9 {
            let c = [(i as f64 + (j % 2) as f64 / 2.0) * a - a, j as f64 * a * 3f64.sqrt() / 2.0];
            let at = |q: f64, k: f64| [c[0] + q * (k * PI / 3.0).cos(), c[1] + q * (k * PI / 3.0).sin()];
            put((0..12).map(|k| if k % 2 == 0 { at(r, k as f64 / 2.0) } else { at(d, k as f64 / 2.0) }).collect(), &mut cells);
            // the gap around a corner of the honeycomb, between three stars
            for k in [1.0, 2.0] { let v = at(a / 3f64.sqrt(), k - 0.5); let s = a / 3f64.sqrt() - d; let first = (k - 0.5) * PI / 3.0 + PI; let e = [v[0], v[1]]; let side = a / 2.0 / 3f64.sqrt();
                put((0..6).map(|q| { let t = first + q as f64 * PI / 3.0; let l = if q % 2 == 0 { s } else { side }; [e[0] + l * t.cos(), e[1] + l * t.sin()] }).collect(), &mut cells); }
        } }
        let mut b: Vec<f64> = vec![6.0, 0.0, 0.0, 3.0, 0.0, 0.0, 1.0, w, h, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.01, 0.0];
        b.extend([1.0, 4.0, 0.0, 0.0, w, 0.0, w, h, 0.0, h]);
        b.push(cells.len() as f64);
        for (i, c) in cells.iter().enumerate() { b.extend([i as f64, 1.0, c.len() as f64]); for p in c { b.extend([p[0], p[1], 0.0]); } }
        let o = voronoi_core::run(&b.iter().flat_map(|v| v.to_le_bytes()).collect::<Vec<u8>>());
        if o[0] == 0 { println!("{}", String::from_utf8_lossy(&o[16..])); continue; }
        println!("plate of stars {deg}: {} openings, {} faces, {:.2} MB, {:.0} ms", cells.len(), u32::from_le_bytes(o[8..12].try_into().unwrap()), (o.len() - 16) as f64 / 1e6, t0.elapsed().as_secs_f64() * 1e3);
        std::fs::write(format!("{to}/plate-star-{deg}.step"), &o[16..]).unwrap();
    }
}
