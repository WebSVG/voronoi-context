Status: Open

# State

31 December 2026, by Claude: survey, diagrams and mock-ups. No editor code, nothing online on the two sites.

- Later that day: the owner's first choices are in the [plan](plan.md#decisions). The [viewer](viewer.md) and the [heavy calculation](processing.md) are surveyed and measured, with new diagrams.
- 20 ideas work as real shapes, not drawings. Times and mesh checks are in the [survey](survey.md#own-test).
- The page was tried in headless Chrome at 1280, 390 and 760 pixels (dark): picking ideas, sliders, keep and drop, the choice of place. No errors, no sideways scroll. At 390 pixels, on the owner's computer, foam appeared in 0.5 s and the heart in 3.5 s.
- Not tested: a real phone, saving answers from the owner's account, a print.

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
