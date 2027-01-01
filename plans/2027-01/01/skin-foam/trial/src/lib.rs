//! Trial for Skin and Foam, to learn what they cost. Not editor code.
//! `wrap`: the flat cells rolled around an object, exact. `field`: one grid method for balls, models and all foam.
pub mod field;
pub mod mesh;
pub mod model;
pub mod shape;
pub mod wrap;
use mesh::Mesh;

/// Job: [mode, shape, count, bar, wall, look, seed, even, step, width, height, small, round, amount, ...more]
/// mode 6 as 5, cut open to look inside. Shapes 10 to 13 there are the objects of mode 0
/// mode 5 from Skin to Foam, `wall` is the depth and `amount` the thickness of the net outside
/// mode 0 wrap, 1 skin by field, 2 foam by field, 3 a model as triangles for the next jobs, 4 the same with every 100th triangle missing
pub struct Job<'a> { pub mode: u32, pub shape: u32, pub n: usize, pub bar: f64, pub wall: f64, pub look: u32, pub seed: u32, pub even: usize, pub h: f64, pub w: f64, pub tall: f64, pub small: f64, pub round: f64, pub amount: f64, pub more: &'a [f64] }
impl Job<'_> { /// the thickness of the floor: the same for every depth, so that the pattern stays
    pub fn net(&self) -> f64 { 2.4 } }
pub fn read(a: &[f64]) -> Job<'_> { Job { mode: a[0] as u32, shape: a[1] as u32, n: a[2] as usize, bar: a[3], wall: a[4], look: a[5] as u32, seed: a[6] as u32, even: a[7] as usize, h: a[8], w: a[9], tall: a[10], small: a[11], round: a[12], amount: a[13], more: &a[14..] } }
pub fn run(a: &[f64]) -> Mesh { let j = read(a); match j.mode { 0 => wrap::build(&j), 1 | 2 | 5 | 6 => field::build(&j), _ => model::load(&j) } }

/// the same numbers as in the editor
pub struct Rnd(pub i32);
impl Rnd { pub fn next(&mut self) -> f64 { self.0 = self.0.wrapping_add(0x6D2B79F5); let a = self.0; let mut t = (a ^ ((a as u32) >> 15) as i32).wrapping_mul(1 | a); t = t.wrapping_add((t ^ ((t as u32) >> 7) as i32).wrapping_mul(61 | t)) ^ t; ((t ^ ((t as u32) >> 14) as i32) as u32) as f64 / 4294967296.0 } }

#[cfg(target_arch = "wasm32")]
mod wasm {
    use std::cell::RefCell;
    thread_local! { static JOB: RefCell<Vec<f64>> = const { RefCell::new(Vec::new()) }; static OUT: RefCell<Vec<u8>> = const { RefCell::new(Vec::new()) }; }
    #[no_mangle] pub extern "C" fn room(n: usize) -> *mut f64 { JOB.with_borrow_mut(|j| { j.clear(); j.resize(n, 0.0); j.as_mut_ptr() }) }
    #[no_mangle] pub extern "C" fn go() -> usize { let m = JOB.with_borrow(|j| crate::run(j)); OUT.with_borrow_mut(|o| { *o = m.bytes(); o.len() }) }
    #[no_mangle] pub extern "C" fn answer() -> *const u8 { OUT.with_borrow(|o| o.as_ptr()) }
}
