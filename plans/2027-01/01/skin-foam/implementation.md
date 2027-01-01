Status: Open

# State

1 January 2027, by Claude: review, tests and diagrams are done. The owner chose menu B from four. It is drawn in detail as a working mock with a live tree of actions, object sliders, patterns of the 2D editor rolled around objects, and a cutting plane. No editor code, nothing on the two sites. The grid is given up.

Built the same day on `next`: the vase and the lamp shade with four surfaces, menu B, the cut, the export with 3MF, STL and the design file, CC0. The Double net and STEP followed the same day, from `core/src/exact.rs` and `step.rs` of the plan [exact shapes](../exact-3d/plan.md). PrusaSlicer 2.9 opens the vase as 3MF, STL and STEP, single and double, as one closed part of the right size. The owner opened the Double net vase and measured 12.4 cm, as it should be. The program is not noted. Not tested: a print, a real phone. The foam ball and foam in the wall came in the evening, from `core/src/foam.rs`. Foam with many cells is slow: 300 cells at 20 mm take 2 s for a new shape and 77 MB as STEP. STEP for the other surfaces and for flat pieces followed in the afternoon, and 3MF and STL now come from the same formulas.

Later the same day: only one section is open at a time, and Export opens a full page in three versions. The owner chose the section of version 1 and the full page of version 2, and allowed building. Going on in `../voronoi` on `next`.

The pictures `way`, `cut` and `wall` in `page/pic` were taken with commit `ac95f37`. The page no longer makes them.

| Path | What it is |
| --- | --- |
| `trial/` | Rust trial of both functions, about to be thrown away or moved into `core/` of the editor. Job layout in `trial/src/lib.rs` |
| `source/build.sh` | Builds the trial, natively and as `page/trial.wasm` |
| `page/tree.js`, `source/tree.mjs` | The tree of actions, and its diagram and numbers. Run `stage.mjs` first |
| `page/viewer.js` | A copy of the editor's viewer with the cutting plane |
| `page/export.js`, `source/sizes.mjs` | The three versions of the export, and the sizes of the files |
| `error.exe` | The largest error in mm of the triangles, and closed solids |
| `source/bumps.mjs` | The close-ups of the bumps |
| `source/stage.mjs [pics\|flat]` | Puts the page together, and takes its pictures |
| `source/check.mjs <folder> [press]` | Opens the page at four widths, and compares each view with the tree. With `press`, tries every object with its sliders, patterns and surfaces |
| `source/speed.mjs 1,3,6` | The times in Chrome. Copy `page/trial.wasm` to `.cache/trial-wasm/simd.wasm` first |
| `source/count.mjs` | Counts the buttons of the two pages of the editor |
| `check.exe all 0..3`, `depth.exe` | Closed solids for all mixes, and the way from Skin to Foam |

Page check in Chrome at 360, 390, 720 and 1280 pixels, light and dark: no errors, nothing sticks out sideways, every view has as many actions as the tree says, and 213 presses without a failed shape.

Known faults of the trial: see [test.md](test.md#faults-and-what-is-not-tested).

1 January 2027, evening: Auto with One net, Two nets and Foam is on `next`. Every button pressed at 390 and 1280 px without an error. `page-test.mjs` had left out the surface of the vase and the lamp shade until now, because its undo also took the object back. It covers them now. PrusaSlicer opens the thinnest foam, a thick single net and a wide double net as one closed part each, as STL and STEP. Nothing printed.
