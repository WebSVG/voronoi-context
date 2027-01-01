// makes the trial measure itself: how far is the drawn surface from the formula, and what two repairs bring
import fs from 'node:fs'; const f='src/field.rs'; let s=fs.readFileSync(f,'utf8'); const r=(a,b)=>{ if(s.split(a).length!==2) throw Error('not once: '+a.slice(0,60)); s=s.replace(a,()=>b); };
r('let mut s = [[0f32; 4]; 4]; for e','let mut cr: [Vec<V>; 4] = Default::default(); let mut s = [[0f32; 4]; 4]; for e');
r('let s = &mut s[id[e] as usize];','cr[id[e] as usize].push(p); let s = &mut s[id[e] as usize];');
r('for s in &s[..*n as usize] { m.add(','for (zz, s) in s[..*n as usize].iter().enumerate() { CROSS.with_borrow_mut(|c| c.push(std::mem::take(&mut cr[zz]))); m.add(');
r('mended += 1; m.add(','mended += 1; CROSS.with_borrow_mut(|c| c.push(vec![])); m.add(');
r('let g = kept(&s, h, 2.0, if floor','CROSS.with_borrow_mut(|c| c.clear()); let all: Vec<S> = seeds.iter().enumerate().map(|(i, p)| [p[0], p[1], p[2], if keep.is_empty() || keep[i] { 1.0 } else { 0.0 }]).collect(); let g = kept(&s, h, 2.0, if floor');
r('let mut m = surface(&g, &seeds); m.note[0] = n as u32; m.note[1]','let mut m = surface(&g, &seeds); repair(&mut m, h, &|p: V| { let (b, c, x, y) = borders(&all, [p[0]; L], p[1], p[2]); f(s.d(p), b[0], c[0], s.end(p), p, [x[0], y[0]]) }); m.note[0] = n as u32; m.note[1]');
s+=`
thread_local! { static CROSS: std::cell::RefCell<Vec<Vec<V>>> = const { std::cell::RefCell::new(vec![]) }; pub static WAY: std::cell::Cell<u32> = const { std::cell::Cell::new(0) }; pub static ERR: std::cell::RefCell<Vec<f32>> = const { std::cell::RefCell::new(vec![]) }; }
fn grad(f: &dyn Fn(V) -> f32, p: V) -> V { let e = 0.01; [0, 1, 2].map(|k| { let (mut a, mut b) = (p, p); a[k] += e; b[k] -= e; (f(a) - f(b)) / (2.0 * e) }) }
fn step(f: &dyn Fn(V) -> f32, p: V) -> (V, V, f32) { let v = f(p); let g = grad(f, p); let l2 = (g[0] * g[0] + g[1] * g[1] + g[2] * g[2]).max(0.05); let q = [0, 1, 2].map(|k| p[k] - g[k] * v / l2); let l = l2.sqrt(); (q, g.map(|x| x / l), v.abs() / l) }
/// way 0: as it is. 1: every point moved onto the formula. 2: also onto its sharp edges (dual contouring)
fn repair(m: &mut Mesh, h: f32, f: &dyn Fn(V) -> f32) {
    let way = WAY.get(); let n = m.pos.len();
    CROSS.with_borrow(|cr| { assert_eq!(cr.len(), n); for i in 0..n { if way == 0 { break } let p = m.pos[i];
        if way == 2 && cr[i].len() > 2 { // the point that fits all tangent planes best, near the middle
            let pl: Vec<(V, V)> = cr[i].iter().map(|c| { let mut c = *c; let mut g = [0.0; 3]; for _ in 0..3 { let (q, n, _) = step(f, c); c = q; g = n; } (c, g) }).collect();
            let lam = 0.02f32; let mut a = [[0f32; 3]; 3]; let mut b = [0f32; 3]; for k in 0..3 { a[k][k] = lam; } for (c, g) in &pl { let d: f32 = (0..3).map(|k| g[k] * (c[k] - p[k])).sum(); for x in 0..3 { for y in 0..3 { a[x][y] += g[x] * g[y]; } b[x] += g[x] * d; } }
            let det = |a: [[f32; 3]; 3]| a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]); let d = det(a); let x = [0, 1, 2].map(|k| { let mut q = a; for r in 0..3 { q[r][k] = b[r]; } det(q) / d });
            let l = (x[0] * x[0] + x[1] * x[1] + x[2] * x[2]).sqrt(); let s = (h * 1.0 / l.max(1e-9)).min(1.0); m.pos[i] = [0, 1, 2].map(|k| p[k] + x[k] * s);
        } else { let mut q = p; for _ in 0..3 { q = step(f, q).0; } let l = ((q[0] - p[0]).powi(2) + (q[1] - p[1]).powi(2) + (q[2] - p[2]).powi(2)).sqrt(); if l < h { m.pos[i] = q } } } });
    m.normals();
    let mut e: Vec<f32> = m.idx.chunks_exact(3).map(|t| { let c = [0, 1, 2].map(|k| (m.pos[t[0] as usize][k] + m.pos[t[1] as usize][k] + m.pos[t[2] as usize][k]) / 3.0); step(f, c).2 }).collect(); e.sort_by(f32::total_cmp); ERR.set(e);
}
`; fs.writeFileSync(f,s);
fs.writeFileSync('src/bin/bumps.rs',`use std::time::Instant;
fn main() { let a: Vec<f64> = std::env::args().skip(1).map(|v| v.parse().unwrap()).collect(); // depth place, step, way
 for (place, h, way, name) in [(0.02, 1.7, 0, "g17"), (0.02, 0.85, 0, "g085"), (0.02, 0.425, 0, "g042"), (0.02, 0.2125, 0, "g021"), (0.02, 0.85, 1, "on"), (0.02, 1.7, 2, "dc17"), (0.02, 0.85, 2, "dc085"), (0.02, 0.425, 2, "dc042"), (0.34, 0.85, 0, "twin"), (0.34, 0.85, 2, "twindc")] { let _ = &a;
  let j = vec![5., 11., 150., 2.8, 1000.0 + place, 0., 1., 4., h, 80., 124., 0.7, 0.4, 2.4]; trial::field::WAY.set(way); let t = Instant::now(); let m = trial::run(&j); let ms = t.elapsed().as_millis(); let (o, c, v) = m.check();
  trial::field::ERR.with_borrow(|e| { let q = |p: f64| e[((e.len() - 1) as f64 * p) as usize]; println!("{name:7} place {place} step {h:6} way {way} tri {:8} open {o} crowded {c} cm3 {:.2} {ms} ms | away from formula, mm: middle {:.4} 95% {:.4} 99% {:.4} most {:.4} | share over 0.05 mm {:.1}%", m.idx.len() / 3, v / 1000.0, q(0.5), q(0.95), q(0.99), q(1.0), e.iter().filter(|x| **x > 0.05).count() as f64 * 100.0 / e.len() as f64) });
  std::fs::write(format!("out/{name}.bin"), m.bytes()).unwrap(); } }
`);
