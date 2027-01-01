Status: Open

# State

1 January 2027, by Claude: research, trials and report are done. The owner chose way A the same day. Foam in a ball and in the wall of a vase was tried and works, and so do the first steps of the rescue path. The owner chose CC0 and allowed building on the GitHub copy. The exact part in Rust is done and on the GitHub copy since `9abb934`. A lighter STEP for foam in the vase is tried and works, still as a trial script.

Since `f749252` the GitHub copy saves STEP for every surface and every flat piece. Foam in a ball is in the engine, on the branch `step-all` of `../voronoi`, commit `fd7c3a8`. Next: the ball on the page, by [Skin and Foam](../skin-foam/plan.md).

Later: a STEP file in a real CAD program, a print, and foam in the wall of a vase in Rust.

## The engine part

`core/src/exact.rs` builds one solid of faces and edges for the open net, single or double, around a vase, a lamp shade, a pot or a ring. `core/src/step.rs` writes it as STEP. Triangles come from the same solid, with a largest error in mm. `cargo run --release --example exact -- <folder>` writes six examples.

| 1 January 2027, on omni | Faces | STEP | Triangles at 0.05 mm | Volume in OpenCascade, mm³ | PrusaSlicer |
| --- | --- | --- | --- | --- | --- |
| Vase, 150 cells, single | 2,016 | 3.9 MB | 30,388 | 30,707 | one closed part |
| Vase, double, gap 5 mm | 4,770 | 9.0 MB | 69,894 | 68,300 | one closed part |
| Lamp shade, 90 cells, single | 1,158 | 2.2 MB | not counted again | 23,285 | one closed part |
| Lamp shade, double | 2,790 | 5.1 MB | not counted again | 62,608 | one closed part |
| Vase, 180 square cells, single | 1,818 | 3.3 MB | not counted again | 32,659 | one closed part |
| Vase, square cells, double | 4,458 | 8.0 MB | 64,856 | 69,975 | not tried |

- OpenCascade reads all six as one valid solid. The first trial took 8 MB for the single vase.
- `core/tests/exact.rs`: about 600 solids, closed and within the asked error. Without a gap they agree with `roll.rs` in size and volume.
- On the double net, corners are rounded at most like 0.4, because the windows between the nets need a straight piece of bar.
- Not tested: a CAD program, a print, and whether thin places of extreme mixes touch each other.

What was learned: corners closer than 0.01 mm must be joined in the same way for all cells, or the solid does not close. A distance along the surface is no error, so only the distance across it may ask for more triangles.

### Every surface and flat pieces

`exact.rs` also builds raised bars, pebbles and hollows around an object. `core/src/flat.rs` builds flat pieces in every relief and form from the same design as `height.rs`, with the real arcs of the drawing. `cargo test --release --test flat` checks them.

| 1 January 2027, on omni | Result |
| --- | --- |
| Library drawings in every relief, 252 mixes | All build |
| 20 flat ready designs in OpenCascade | All valid, with the size and volume of the picture. One solid each, the butterfly is 7 loose parts |
| The same in PrusaSlicer, and 3 objects | All closed |
| Size of STEP | Most 1 to 8 MB. Largest are sunflower with 14 MB and the stone vase with about 12 MB |

- Hills and hollows are quarter ellipses over their edge. On a flat piece they are exact in STEP, bent or around an object they are smooth splines within 0.0004 mm.
- Bowl, dome, arch, fold and wave are one smooth surface of heights. In the bowl it may differ from the formula of the screen by up to about 0.07 mm, calculated, not measured.
- Lines that stand for a curve become arcs again, within 0.011 mm. A round outline gets a few round walls instead of hundreds of flat ones.
- Raised bars and hollows can't follow the highest places Around and Inside. The page then says what to change. No ready design needs it.
- `roll.rs` closes the inside of closed walls too roughly, which made them up to 10 % heavier. 3MF and STL now come from the exact solid, the screen still from `roll.rs`.

### Foam in a ball

`core/src/foam.rs`: flat walls between the cells, windows with round corners, a true ball outside. `cargo run --release --example foam -- <folder>` writes three balls.

| Ball | Windows inside, outside | Faces | STEP | Triangles | Check |
| --- | --- | --- | --- | --- | --- |
| 70 mm, 60 cells | 233, 45 | 3,330 | 3.8 MB | 36,876 | One valid solid in OpenCascade, one closed part in PrusaSlicer, 37,837 mm³ |
| 80 mm, 25 cells | 91, 23 | 1,398 | 1.6 MB | 20,986 | The same, 29,551 mm³ |
| 100 mm, 220 cells | 967, 125 | 13,763 | 16 MB | 124,728 | Only closed in our own test |

- 200 balls of 50 to 120 mm with 5 to 250 cells are closed. Lines through four of them go in and out of the material in turns, so nothing overlaps.
- It takes about 0.1 s for 60 cells and 0.3 s for 250, with triangles for the screen.
- A window in the skin has to stay away from the edges of its cell on both sides of the skin. In the trial script only the inner side counted, so windows could cut each other.
- Cells too small for a window stay solid, so that no powder is caught.
- The ball has no flat foot, so a print needs supports or a raft. Not printed yet.

## The scripts

Results go into a folder you name, best in `.cache/`. Needs Node.js 24.

| Path in `source/` | What it does |
| --- | --- |
| `make.mjs <folder>` | Writes the four STEP files and `info.json` with their volumes |
| `step.mjs` | The STEP writer |
| `solids.mjs`, `foam-solid.mjs` | The shapes: 2D design with thickness, skin and double net on a vase, foam in a block |
| `make-curved.mjs <folder> [ball\|wall\|light]`, `foam-curved.mjs` | Foam in a ball and in the wall of a vase, and the vase with a smaller file |
| `recognise.mjs`, `recognise-run.mjs` | From triangles to formulas, and its test. Run it like `check-cad.mjs`, with this folder as `file:///` address |
| `foam-in-model.mjs` | Foam cut out of a model of triangles. Run it the same way |
| `foam.mjs <folder>` | The bars as 3MF, and how many joints a ball can close |
| `import.mjs` | Noise against wanted bumps |
| `check-cad.mjs`, `tess.mjs`, `fuse-bars.mjs` | Tests with OpenCascade and Manifold. Copy them to a folder with `npm i --ignore-scripts occt-wasm manifold-3d` and the STEP files in `out/` |
| `check-flat.mjs` | The flat ready designs as STEP, read back by OpenCascade. The first lines say how to run it |
| `bumps-patch.mjs` | Measures the bumps. Run it in a copy of `../skin-foam/trial` from commit `ac95f37` |
| `stills.html`, `stills.mjs <folder>` | The pictures of the two pages. A second word takes only pictures with that name |
| `stage.mjs` | Puts both pages, `index.html` and `next.html`, together in `.cache/exact-3d` |

Page check in Chrome at 390, 720 and 1200 pixels, light and dark: no errors, no missing pictures, nothing sticks out sideways.
