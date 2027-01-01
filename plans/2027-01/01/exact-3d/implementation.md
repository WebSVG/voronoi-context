Status: Open

# State

1 January 2027, by Claude: research, trials and report are done. The owner chose way A the same day. Foam in a ball and in the wall of a vase was tried and works, and so do the first steps of the rescue path. The owner chose CC0 and allowed building on the GitHub copy. The exact part in Rust is done, on the branch `twin` of `../voronoi` (commits `e8857cf` and `5712ed5`). The thread of Skin and Foam puts it into the page. A lighter STEP for foam in the vase is tried and works, still as a trial script.

Later: a STEP file in a real CAD program, and foam in Rust.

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
| `bumps-patch.mjs` | Measures the bumps. Run it in a copy of `../skin-foam/trial` from commit `ac95f37` |
| `stills.html`, `stills.mjs <folder>` | The pictures of the two pages. A second word takes only pictures with that name |
| `stage.mjs` | Puts both pages, `index.html` and `next.html`, together in `.cache/exact-3d` |

Page check in Chrome at 390, 720 and 1200 pixels, light and dark: no errors, no missing pictures, nothing sticks out sideways.
