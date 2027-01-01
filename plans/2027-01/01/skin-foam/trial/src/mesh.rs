pub const FRAME: u32 = u32::MAX;
#[derive(Default)]
pub struct Mesh { pub pos: Vec<[f32; 3]>, pub nor: Vec<[f32; 3]>, pub idx: Vec<u32>, pub cell: Vec<u32>, pub note: [u32; 4] }
pub fn sub(a: [f32; 3], b: [f32; 3]) -> [f32; 3] { [a[0] - b[0], a[1] - b[1], a[2] - b[2]] }
pub fn cross(a: [f32; 3], b: [f32; 3]) -> [f32; 3] { [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] }
impl Mesh {
    pub fn add(&mut self, p: [f32; 3], cell: u32) -> u32 { self.pos.push(p); self.nor.push([0.0; 3]); self.cell.push(cell); self.pos.len() as u32 - 1 }
    pub fn tri(&mut self, a: u32, b: u32, c: u32) { if a != b && b != c && a != c { self.idx.extend([a, b, c]) } }
    pub fn normals(&mut self) {
        for t in self.idx.chunks_exact(3) { let [a, b, c] = [t[0] as usize, t[1] as usize, t[2] as usize]; let n = cross(sub(self.pos[b], self.pos[a]), sub(self.pos[c], self.pos[a])); for i in [a, b, c] { for k in 0..3 { self.nor[i][k] += n[k]; } } }
        for n in &mut self.nor { let l = (n[0] * n[0] + n[1] * n[1] + n[2] * n[2]).sqrt().max(1e-20); *n = n.map(|v| v / l); }
    }
    /// by place: edges whose triangles don't cancel out, edges with more than two triangles, and the volume
    pub fn check(&self) -> (usize, usize, f64) {
        let mut e = std::collections::HashMap::with_capacity(self.idx.len()); let mut vol = 0.0;
        for t in self.idx.chunks_exact(3) {
            let q = [t[0], t[1], t[2]].map(|i| self.pos[i as usize]); let n = cross(q[1], q[2]); vol += (q[0][0] * n[0] + q[0][1] * n[1] + q[0][2] * n[2]) as f64 / 6.0;
            let p = q.map(|p| p.map(|v| (v + 0.0).to_bits()));
            for k in 0..3 { let (a, b) = (p[k], p[(k + 1) % 3]); if a != b { let v = e.entry((a.min(b), a.max(b))).or_insert((0i32, 0u32)); v.0 += if a < b { 1 } else { -1 }; v.1 += 1; } }
        }
        (e.values().filter(|v| v.0 != 0).count(), e.values().filter(|v| v.1 > 2).count(), vol)
    }
    pub fn bytes(&self) -> Vec<u8> {
        let mut o = Vec::with_capacity(24 + self.pos.len() * 20 + self.idx.len() * 4);
        for v in [self.pos.len() as u32, self.idx.len() as u32, self.note[0], self.note[1], self.note[2], self.note[3]] { o.extend(v.to_le_bytes()); }
        for p in &self.pos { for v in p { o.extend(v.to_le_bytes()); } }
        for n in &self.nor { o.extend([(n[0] * 127.0) as i8 as u8, (n[1] * 127.0) as i8 as u8, (n[2] * 127.0) as i8 as u8, 0]); }
        for v in &self.cell { o.extend(v.to_le_bytes()); }
        for v in &self.idx { o.extend(v.to_le_bytes()); }
        o
    }
}
