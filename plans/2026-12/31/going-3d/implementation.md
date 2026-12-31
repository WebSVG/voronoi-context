Status: Open

# State

31 December 2026, by Claude: survey, diagrams and mock-ups. No editor code, nothing online on the two sites.

- Later that day: the owner's first choices are in the [plan](plan.md#decisions). The [viewer](viewer.md) and the [heavy calculation](processing.md) are surveyed and measured, with new diagrams.
- 20 ideas work as real shapes, not drawings. Times and mesh checks are in the [survey](survey.md#own-test).
- The page was tried in headless Chrome at 1280, 390 and 760 pixels (dark): picking ideas, sliders, keep and drop, the choice of place. No errors, no sideways scroll. At 390 pixels, on the owner's computer, foam appeared in 0.5 s and the heart in 3.5 s.
- Not tested: a real phone, saving answers from the owner's account, a print.

## Step 1: Height, 31 December 2026

Online at <https://websvg.github.io/voronoi/3d/>, commit `50fde34`. Not on the Firebase site.

- Tested as WebAssembly: 44 designs, 4 looks, with and without floor. All solids are closed, and the volume of the raised frame is right.
- Native and WebAssembly give exactly the same numbers in 152 shapes.
- The page was tried in Chrome, on the GitHub copy and with the native server: all looks, STL, a design from 2D, dark, 320 to 1280 pixels wide. No errors.
- Times are in [speed.md](speed.md).
- Not tested: a real phone, a slicer, a print, Safari and Firefox.

| File in `source/` | What it does |
| --- | --- |
| `page-test.mjs` | Tries the page and takes pictures |
| `speed-3d.mjs` | Writes the numbers of `speed.md` |

Second round, commit `0426f7f`: lift, Turn, Move and zoom, the 3D link in 2D. Lifted solids are closed and larger by exactly the lift in all 44 designs. The top bar of 2D was measured from 320 to 1400 pixels with `source/bar-test.mjs`.

Third round, commit `3c8222d`: points are shared, native Rust is quicker on a phone, see [speed.md](speed.md). The owner keeps the lift slider.

Fourth round, commits `79374ed` and `fb03b4f`: one top bar for 2D and 3D, undo and redo, a guide in six steps, controls beside or below as in 2D, and no switch to native Rust any more. `source/same-bar.mjs` compares the place of every shared button in both pages at eight sizes. All are the same, except the row of tabs when the controls are below (3D has one save button, 2D has more) and 16 pixels of height at 320 pixels wide. `source/undo-test.mjs` tries undo and the guide. All tests take another checkout with `SITE=<path>`.

Fifth round, commit `2830e49`: one design for 2D and 3D, see [ready designs](../ready-3d/implementation.md).

## Files of the brainstorm

| File | What it holds |
| --- | --- |
| `page/index.html` | The page. It expects the SVG files of `diagrams/` beside it |
| `page/kit.js`, `page/view.js`, `page/worker.js` | The shapes and ideas, the turning view, and the calculation in the background |
| `page/pic/` | One picture for each idea |
| `source/diagrams.mjs`, `source/cells3d.mjs` | Write `diagrams/`, with exact 3D cells. Needs `../voronoi` |
| `source/stills.mjs`, `source/stills.html`, `source/sheet.html` | Take the pictures. Need Chrome |
| `source/measure-2d.mjs`, `source/profile-3d.mjs` | Time of the 2D engine, and the share of each step in 3D |
| `source/kernel.mjs`, `source/bench.mjs` | The heavy step in JavaScript and WebAssembly, and the comparison: `node bench.mjs 200 300` |
| `source/browser.mjs`, `source/blank.html` | The same in Chrome, with the 2D editor and WebGPU |
| `source/measure.mjs` | Time, triangles and open edges: `node measure.mjs 90` |
