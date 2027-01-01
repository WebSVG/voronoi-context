//! Shapes as distances: negative inside, in mm.
use crate::{model, Job, Rnd};
pub type V = [f32; 3];
fn ball(p: V, c: V, r: V) -> f32 { let q = [0, 1, 2].map(|k| p[k] - c[k]); let k = ((q[0] / r[0]).powi(2) + (q[1] / r[1]).powi(2) + (q[2] / r[2]).powi(2)).sqrt(); let g = ((q[0] / r[0] / r[0]).powi(2) + (q[1] / r[1] / r[1]).powi(2) + (q[2] / r[2] / r[2]).powi(2)).sqrt(); if g < 1e-9 { -r[0].min(r[1]).min(r[2]) } else { k * (k - 1.0) / g } }
fn join(a: f32, b: f32, k: f32) -> f32 { let h = (k - (a - b).abs()).max(0.0) / k; a.min(b) - h * h * k / 4.0 }
pub struct Table { pub o: V, pub h: f32, pub n: [usize; 3], pub v: Vec<f32> }
impl Table { pub fn at(&self, p: V) -> f32 { let mut i = [0; 3]; let mut f = [0.0; 3]; for k in 0..3 { let q = ((p[k] - self.o[k]) / self.h).clamp(0.0, (self.n[k] - 1) as f32); i[k] = (q as usize).min(self.n[k].max(2) - 2); f[k] = q - i[k] as f32; if self.n[k] == 1 { i[k] = 0; f[k] = 0.0 } } let (a, b) = (self.n[0], self.n[0] * self.n[1]); let q = i[2] * b + i[1] * a + i[0]; let flat = self.n[2] == 1;
    let l = |q: usize| { let x = self.v[q] + (self.v[q + 1] - self.v[q]) * f[0]; let y = self.v[q + a] + (self.v[q + a + 1] - self.v[q + a]) * f[0]; x + (y - x) * f[1] }; if flat { l(q) } else { let (x, y) = (l(q), l(q + b)); x + (y - x) * f[2] } } }
pub struct Shape { pub kind: u32, pub half: V, k: f32, table: Option<Table>, turn: Vec<[f32; 2]>, pub floor: bool }
impl Shape {
    /// 0 box, 1 ball, 2 duck, 3 heart, 4 the loaded model, 5 a flat outline made thick (points in `more`, each in 0..1), 6 a lamp shade: only its side is skin, the ends are cut
    pub fn new(j: &Job) -> Shape { let k = j.w as f32;
        match j.shape { 0 => Shape { kind: 0, half: [k / 2.0, k / 2.0, j.tall as f32 / 2.0], k: 1.0, table: None, turn: vec![], floor: false }, 1 => Shape { kind: 1, half: [k / 2.0; 3], k: 1.0, table: None, turn: vec![], floor: false }, 2 => Shape { kind: 2, half: [54.0, 30.0, 41.0].map(|v| v * k / 108.0), k: k / 108.0, table: None, turn: vec![], floor: false }, 3 => Shape { kind: 3, half: [38.0, 23.0, 41.0].map(|v| v * k / 76.0), k: k / 76.0, table: None, turn: vec![], floor: false },
            4 => { let t = model::table(j.h.max(0.6) as f32); let half = [0, 1, 2].map(|i| (t.n[i] - 1) as f32 * t.h / 2.0 - 4.0 * t.h); Shape { kind: 4, half, k: 1.0, table: Some(t), turn: vec![], floor: false } }
            6 | 10..=13 => { let w = if j.shape == 6 { 2 } else { j.shape - 10 }; let r = |t: f64| j.w / 2.0 * crate::wrap::profile(w, t.clamp(0.0, 1.0), crate::wrap::form(j.more)); let turn = (0..=400).map(|i| { let t = i as f64 / 400.0; let s = (r(t + 1e-3) - r(t - 1e-3)) / (((t + 1e-3).min(1.0) - (t - 1e-3).max(0.0)) * j.tall); [r(t) as f32, (1.0 / (1.0 + s * s).sqrt()) as f32] }).collect(); Shape { kind: 6, half: [k / 2.0, k / 2.0, j.tall as f32 / 2.0], k: 1.0, table: None, turn, floor: w != 2 && j.more.first() != Some(&1.0) } }
            _ => { let ht = j.more[0] as f32; let pts: Vec<[f32; 2]> = j.more[1..].chunks_exact(2).map(|p| [(p[0] as f32 - 0.5) * k, (p[1] as f32 - 0.5) * ht]).collect(); let h = 0.6; let (nx, ny) = (((k + 16.0) / h) as usize + 2, ((ht + 16.0) / h) as usize + 2); let o = [-k / 2.0 - 8.0, -ht / 2.0 - 8.0, 0.0]; let mut v = Vec::with_capacity(nx * ny);
                for y in 0..ny { for x in 0..nx { let p = [o[0] + x as f32 * h, o[1] + y as f32 * h]; let (mut d, mut ins) = (f32::MAX, false); for i in 0..pts.len() { let (a, b) = (pts[i], pts[(i + 1) % pts.len()]); let (e, w) = ([b[0] - a[0], b[1] - a[1]], [p[0] - a[0], p[1] - a[1]]); let t = ((w[0] * e[0] + w[1] * e[1]) / (e[0] * e[0] + e[1] * e[1]).max(1e-12)).clamp(0.0, 1.0); d = d.min((w[0] - e[0] * t).powi(2) + (w[1] - e[1] * t).powi(2)); if (a[1] > p[1]) != (b[1] > p[1]) && p[0] < a[0] + (p[1] - a[1]) / (b[1] - a[1]) * e[0] { ins = !ins } } v.push(if ins { -d.sqrt() } else { d.sqrt() }); } }
                Shape { kind: 5, half: [k / 2.0, ht / 2.0, j.tall as f32 / 2.0], k: 1.0, table: Some(Table { o, h, n: [nx, ny, 1], v }), turn: vec![], floor: false } } } }
    pub fn d(&self, p: V) -> f32 { let bx = |p: V, h: V, r: f32| { let q = [0, 1, 2].map(|k| p[k].abs() - h[k] + r); q.map(|v| v.max(0.0)).iter().map(|v| v * v).sum::<f32>().sqrt() + q[0].max(q[1]).max(q[2]).min(0.0) - r };
        match self.kind { 0 => bx(p, self.half, 2.0), 1 => (p[0] * p[0] + p[1] * p[1] + p[2] * p[2]).sqrt() - self.half[0],
            2 => { let q = p.map(|v| v / self.k); let d = join(join(join(join(ball(q, [0.0, 0.0, -16.0], [40.0, 27.0, 23.0]), ball(q, [18.0, 0.0, 4.0], [15.0, 15.0, 16.0]), 10.0), ball(q, [22.0, 0.0, 23.0], [17.0, 16.0, 17.0]), 8.0), ball(q, [-37.0, 0.0, -3.0], [13.0, 13.0, 12.0]), 18.0), ball(q, [41.0, 0.0, 20.0], [10.0, 9.0, 4.5]), 4.0); d.max(-35.0 - q[2]) * self.k }
            3 => { let f = |p: V| { let [x, y, z] = p.map(|v| v / self.k / 33.0); let a = x * x + 2.25 * y * y + z * z - 1.0; a * a * a - x * x * z * z * z - 0.1125 * y * y * z * z * z }; let q = [p[0], p[1], p[2] - 4.0 * self.k]; let v = f(q); let e = 0.3; let g = ((f([q[0] + e, q[1], q[2]]) - v).powi(2) + (f([q[0], q[1] + e, q[2]]) - v).powi(2) + (f([q[0], q[1], q[2] + e]) - v).powi(2)).sqrt() / e; v / g.max(0.004) }
            6 => { let q = ((p[2] / self.half[2] / 2.0 + 0.5) * 400.0).clamp(0.0, 399.99); let i = q as usize; let f = q - i as f32; let (a, b) = (self.turn[i], self.turn[i + 1]); ((p[0] * p[0] + p[1] * p[1]).sqrt() - a[0] - (b[0] - a[0]) * f) * (a[1] + (b[1] - a[1]) * f) }
            4 => self.table.as_ref().unwrap().at(p), _ => { let a = self.table.as_ref().unwrap().at(p); let b = p[2].abs() - self.half[2]; (a.max(0.0).powi(2) + b.max(0.0).powi(2)).sqrt() + a.max(b).min(0.0) } } }
    /// how far inside the cut ends
    pub fn end(&self, p: V) -> f32 { if self.kind == 6 { self.half[2] - p[2].abs() } else { 1e6 } }
    fn push(&self, mut p: V) -> V { for _ in 0..3 { let e = 0.3; let v = self.d(p); let g = [0, 1, 2].map(|k| { let mut q = p; q[k] += e; (self.d(q) - v) / e }); let l = (g[0] * g[0] + g[1] * g[1] + g[2] * g[2]).max(0.05); for k in 0..3 { p[k] -= v * g[k] / l; } } p }
    /// seeds spread on the skin, in the shape, or in a box around it
    pub fn seeds(&self, j: &Job, skin: bool, around: bool) -> Vec<V> {
        let mut rnd = Rnd((j.seed * 7919 + 5) as i32); let want = (j.n * 20).clamp(1500, 9000); let mut pool: Vec<V> = Vec::with_capacity(want); let mut tries = 0; let grow = if around { 6.0 } else { 0.0 };
        while pool.len() < want && tries < want * 200 { tries += 1; let mut p = [0, 1, 2].map(|k| (rnd.next() as f32 * 2.0 - 1.0) * (self.half[k] + grow)); if !around { let v = self.d(p); if skin { if v.abs() > 2.0 { continue } p = self.push(p); } else if v > 0.0 { continue } }
            if self.kind == 6 { p[2] = p[2].clamp(-self.half[2], self.half[2]) }
            if j.small != 0.0 { let t = (p[2] / self.half[2] + 1.0) / 2.0; if rnd.next() as f32 > 0.06 + 0.94 * if j.small > 0.0 { (1.0 - t).powi(2) } else { t * t } { continue } } pool.push(p); }
        let mut far = vec![f32::MAX; pool.len()]; let d2 = |a: V, b: V| (a[0] - b[0]).powi(2) + (a[1] - b[1]).powi(2) + (a[2] - b[2]).powi(2); let mut out: Vec<V> = vec![];
        for _ in 0..j.n.min(pool.len()) { let (mut b, mut bd) = (0, -1.0); for _ in 0..14 { let i = (rnd.next() * pool.len() as f64) as usize; if far[i] > bd { bd = far[i]; b = i; } } let s = pool[b]; out.push(s); for (q, f) in pool.iter().zip(&mut far) { *f = f.min(d2(*q, s)); } }
        for _ in 0..j.even { let mut sum = vec![[0f32; 4]; out.len()]; for q in &pool { let (mut b, mut bd) = (0, f32::MAX); for (i, s) in out.iter().enumerate() { let e = d2(*q, *s); if e < bd { bd = e; b = i; } } for k in 0..3 { sum[b][k] += q[k]; } sum[b][3] += 1.0; } for (p, m) in out.iter_mut().zip(&sum) { if m[3] > 0.0 { let q = [m[0] / m[3], m[1] / m[3], m[2] / m[3]]; *p = if skin { self.push(q) } else { q }; } } }
        out }
    /// one layer of seeds on the skin, then the inside filled with seeds of about the same distance. The first `n` are the skin.
    /// No inner seed comes closer to the skin than `away` cell widths, so the pattern outside never depends on them
    pub fn layered(&self, j: &Job, away: f32) -> (Vec<V>, usize, f32) {
        let mut out = if (10..=13).contains(&j.shape) { crate::wrap::places(&Job { shape: j.shape - 10, more: j.more, ..*j }) } else { self.seeds(j, true, false) }; let n = out.len(); let d2 = |a: V, b: V| (a[0] - b[0]).powi(2) + (a[1] - b[1]).powi(2) + (a[2] - b[2]).powi(2);
        let wide = (0..n).map(|i| (0..n).filter(|&k| k != i).map(|k| d2(out[i], out[k])).fold(f32::MAX, f32::min).sqrt()).sum::<f32>() / n as f32;
        let mut rnd = Rnd((j.seed * 104729 + 11) as i32); let mut miss = 0; while miss < 4000 && out.len() < 3000 { let p = [0, 1, 2].map(|k| (rnd.next() as f32 * 2.0 - 1.0) * self.half[k]); if self.d(p) > -away * wide || out.iter().any(|q| d2(p, *q) < (0.82 * wide).powi(2)) { miss += 1 } else { out.push(p); miss = 0 } }
        (out, n, wide) }
}
