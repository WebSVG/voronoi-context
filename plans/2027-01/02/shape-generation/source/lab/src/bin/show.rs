//! Real cuts through the shapes of the engine as SVG paths, and pictures with a piece taken away: show <folder> <cuts|pictures>
use shape_lab::*;
use std::{collections::HashMap, f64::consts::TAU};
use voronoi_core::{exact::Exact, foam::{ball, deep, spread, Ball, Kind}, roll::{rolled, Cells, Job}, Mesh};
fn object(w: f64, h: f64, form: [f64; 3], n: usize, small: f64) -> Exact {
    let (_, strip, s) = rolled(&Job { kind: 0, form, w, tall: h, open: true, bar: 2.0, wall: 1.6, face: 0, amount: 0.0, round: 0.6, error: 0.05, cells: Cells::Free { n, even: 4, small, seed: 1 } });
    Exact { kind: 0, w, h, form, open: true, sites: s.iter().map(|p| [p[0] / TAU, p[1] / strip.long]).collect(), bar: 2.0, wall: 1.6, gap: 0.0, round: 0.6, face: 0, amount: 0.0, name: "x".into() }
}
/// a flat cut at a height, only the quarter with x and y above -2. In tenths of a mm
fn cut(m: &Mesh, z: f64) -> String {
    let z = z + 1.23e-4;
    let key = |p: [f64; 3]| p.map(|v| (v * 1e4).round() as i64);
    let (mut next, mut at): (HashMap<([i64; 3], [i64; 3]), ([i64; 3], [i64; 3])>, HashMap<([i64; 3], [i64; 3]), [f64; 2]>) = Default::default();
    for t in m.idx.chunks_exact(3) {
        let p = [0, 1, 2].map(|k| { let i = t[k] as usize * 3; [0, 1, 2].map(|e| m.pos[i + e] as f64) });
        let (mut from, mut to) = (None, None);
        for k in 0..3 { let (a, b) = (p[k], p[(k + 1) % 3]); if (a[2] > z) == (b[2] > z) { continue; } let f = (z - a[2]) / (b[2] - a[2]); let q = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; let (x, y) = (key(a), key(b)); let id = if x < y { (x, y) } else { (y, x) }; at.insert(id, q); if a[2] > z { from = Some(id) } else { to = Some(id) } }
        if let (Some(a), Some(b)) = (from, to) { next.insert(a, b); }
    }
    let mut out = String::new();
    while let Some(&start) = next.keys().next() {
        let (mut l, mut i) = (vec![], start);
        while let Some(j) = next.remove(&i) { l.push(at[&i]); i = j; }
        if l.len() < 3 || l.iter().all(|p| p[0] < -2.0) || l.iter().all(|p| p[1] < -2.0) { continue; }
        // leave out points that lie on the line within 0.06 mm
        let mut keep = vec![l[0]]; let mut a = 0; while a < l.len() - 1 { let mut b = a + 1; while b + 1 < l.len() { let (p, q) = (l[a], l[b + 1]); let d = (q[0] - p[0]).hypot(q[1] - p[1]).max(1e-9); if l[a + 1..=b].iter().any(|r| ((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])).abs() / d > 0.06) { break; } b += 1; } keep.push(l[b]); a = b; }
        let n = |v: f64| (v * 10.0).round() as i64;
        let (mut x, mut y) = (n(keep[0][0]), n(-keep[0][1])); out += &format!("M{x} {y}l");
        let mut first = true; for p in &keep[1..] { let (a, b) = (n(p[0]), n(-p[1])); if a == x && b == y { continue; } if !first { out.push(' '); } first = false; out += &format!("{} {}", a - x, b - y); x = a; y = b; }
        out.push('z');
    }
    out
}
/// A picture from the front and a little above. What lies before y = -cut is taken away, and the cut is orange
fn picture(m: &Mesh, cut: f64, file: &str) {
    let s = 720usize; let (mut a, mut b) = ([f64::MAX; 3], [f64::MIN; 3]); for p in m.pos.chunks_exact(3) { for k in 0..3 { a[k] = a[k].min(p[k] as f64); b[k] = b[k].max(p[k] as f64); } }
    let size = (b[2] - a[2]).max(b[0] - a[0]) * 1.36; let k = s as f64 / size; let (sn, cs) = (0.42f64.sin(), 0.42f64.cos()); let (ts, tc) = (0.35f64.sin(), 0.35f64.cos()); let mid = (a[2] + b[2]) / 2.0;
    let mut depth = vec![f64::MAX; s * s]; let mut px = vec![[0u8; 4]; s * s];
    for t in m.idx.chunks_exact(3) {
        let p = [0, 1, 2].map(|k| { let i = t[k] as usize * 3; [0, 1, 2].map(|e| m.pos[i + e] as f64) });
        // turned around the upright axis, then tilted towards the viewer
        let v = p.map(|[x, y, z]| { let (x, y) = (x * tc - y * ts, x * ts + y * tc); let z = z - mid; [s as f64 / 2.0 + x * k, s as f64 / 2.0 - (z * cs + y * sn) * k, y * cs - z * sn] });
        let n = { let (u, w) = ([0, 1, 2].map(|e| p[1][e] - p[0][e]), [0, 1, 2].map(|e| p[2][e] - p[0][e])); let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; let l = (n[0] * n[0] + n[1] * n[1] + n[2] * n[2]).sqrt().max(1e-12); n.map(|q| q / l) };
        let area = (v[1][0] - v[0][0]) * (v[2][1] - v[0][1]) - (v[1][1] - v[0][1]) * (v[2][0] - v[0][0]); if area.abs() < 1e-9 { continue; }
        let back = area > 0.0;
        let r = |e: usize| (v.iter().map(|q| q[e]).fold(f64::MAX, f64::min).floor().max(0.0) as usize, (v.iter().map(|q| q[e]).fold(f64::MIN, f64::max).ceil().max(0.0) as usize).min(s - 1));
        let ((x0, x1), (y0, y1)) = (r(0), r(1));
        for y in y0..=y1 { for x in x0..=x1 { let (qx, qy) = (x as f64 + 0.5, y as f64 + 0.5); let w = |i: usize, j: usize| ((v[j][0] - v[i][0]) * (qy - v[i][1]) - (v[j][1] - v[i][1]) * (qx - v[i][0])) / area; let (w2, w0, w1) = (w(0, 1), w(1, 2), w(2, 0)); if w0 < 0.0 || w1 < 0.0 || w2 < 0.0 { continue; }
            let d = w0 * v[0][2] + w1 * v[1][2] + w2 * v[2][2]; let real = w0 * p[0][1] + w1 * p[1][1] + w2 * p[2][1]; if real < -cut || d >= depth[y * s + x] { continue; }
            depth[y * s + x] = d;
            let fog = 1.0 - 0.45 * ((d + size * 0.5) / size).clamp(0.0, 1.0);
            let l = ((0.35 * n[0] - 0.55 * n[1] + 0.75 * n[2]).max(0.0) * 0.6 + 0.4) * fog;
            px[y * s + x] = if back { [232, 112, 42, 255] } else { [(150.0 * l + 30.0) as u8, (196.0 * l + 34.0) as u8, (214.0 * l + 36.0) as u8, 255] }; } }
    }
    let mut o = format!("P7\nWIDTH {s}\nHEIGHT {s}\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n").into_bytes(); o.extend(px.iter().flatten()); std::fs::write(file, o).unwrap();
}
fn main() {
    let (dir, what) = (std::env::args().nth(1).unwrap(), std::env::args().nth(2).unwrap());
    let e = object(80.0, 80.0, [1.0, 1.0, 0.0], 90, 0.0);
    let make = |k: Kind, d: f64| deep(&e, d, 1, Some(k)).unwrap().0.mesh(0.1).0;
    if what == "cuts" {
        let mut l = vec![];
        for (k, ds) in [(Kind::Net, vec![1.6, 3.0, 5.0, 7.0, 10.0, 14.0]), (Kind::Double, vec![5.0, 7.0, 9.0, 11.0, 14.0, 18.0]), (Kind::Foam, vec![7.0, 9.0, 12.0, 15.0, 18.0, 21.0, 24.0, 28.0, 32.0])] { for d in ds { let m = make(k, d); l.push(format!("{{\"kind\":\"{k:?}\",\"depth\":{d},\"path\":\"{}\"}}", cut(&m, 41.0))); } }
        std::fs::write(format!("{dir}/cuts.json"), format!("[{}]", l.join(",\n"))).unwrap();
        // layer by layer, with what hangs in the air. Four print layers of 0.4 mm are one step
        let mut l = vec![];
        for (k, d) in [(Kind::Net, 1.6), (Kind::Double, 14.0), (Kind::Foam, 24.0)] { let m = make(k, d); let g = Grid::of(&m, 0.4); let [nx, ny, nz] = g.n; let mut steps = vec![];
            for s in 0..50usize { let mut air = vec![]; for z in (s * 4).max(1)..((s + 1) * 4).min(nz) { for y in 0..ny { let mut run: Option<usize> = None; for x in 0..=nx { let hang = x < nx && g.on[g.at(x, y, z)] && !(-1..=1i64).any(|a| (-1..=1i64).any(|b| { let (p, q) = (x as i64 + a, y as i64 + b); p >= 0 && q >= 0 && p < nx as i64 && q < ny as i64 && g.on[g.at(p as usize, q as usize, z - 1)] })); match (hang, run) { (true, None) => run = Some(x), (false, Some(r)) => { let (px, py) = (g.o[0] + r as f64 * 0.4, g.o[1] + y as f64 * 0.4); if g.o[0] + x as f64 * 0.4 > -2.0 && py > -2.0 { air.push(format!("M{} {}h{}", (px * 10.0).round(), (-py * 10.0).round() - 2.0, (x - r) * 4)); } run = None; } _ => {} } } } }
                steps.push(format!("[\"{}\",\"{}\"]", cut(&m, s as f64 * 1.6 + 0.8), air.concat())); }
            l.push(format!("{{\"kind\":\"{k:?}\",\"depth\":{d},\"steps\":[{}]}}", steps.join(",\n"))); }
        std::fs::write(format!("{dir}/layers.json"), format!("[{}]", l.join(",\n"))).unwrap();
    } else {
        for (n, k, d) in [("net", Kind::Net, 1.6), ("double", Kind::Double, 9.0), ("foam-12", Kind::Foam, 12.0), ("foam-28", Kind::Foam, 28.0)] { picture(&make(k, d), 0.0, &format!("{dir}/{n}.pam")); }
        let b = ball(&Ball { r: 40.0, sites: spread(40.0, 70, 12, 1), bar: 2.0, skin: 1.6, round: 0.6, name: "b".into() }).unwrap().mesh(0.1).0; picture(&b, 0.0, &format!("{dir}/ball.pam"));
        let e = object(120.0, 130.0, [1.0, 0.7, 0.05], 160, 0.0);
        picture(&deep(&e, 1.6, 1, Some(Kind::Net)).unwrap().0.mesh(0.1).0, 999.0, &format!("{dir}/lamp.pam"));
    }
}
