Status: Open

# State

1 January 2027, by Claude: research, trials and report are done. The owner chose way A the same day. Foam in a ball and in the wall of a vase was tried and works, and so do the first steps of the rescue path. The owner chose CC0 and allowed building on the GitHub copy. Going on: the exact part in Rust, on the branch `twin` of `../voronoi`.

Later: a STEP file in a real CAD program, and fewer points for the bent sides, because the vase takes 43 MB.

## The scripts

Results go into a folder you name, best in `.cache/`. Needs Node.js 24.

| Path in `source/` | What it does |
| --- | --- |
| `make.mjs <folder>` | Writes the four STEP files and `info.json` with their volumes |
| `step.mjs` | The STEP writer |
| `solids.mjs`, `foam-solid.mjs` | The shapes: 2D design with thickness, skin and double net on a vase, foam in a block |
| `make-curved.mjs <folder> [ball\|wall]`, `foam-curved.mjs` | Foam in a ball and in the wall of a vase |
| `recognise.mjs`, `recognise-run.mjs` | From triangles to formulas, and its test. Run it like `check-cad.mjs`, with this folder as `file:///` address |
| `foam-in-model.mjs` | Foam cut out of a model of triangles. Run it the same way |
| `foam.mjs <folder>` | The bars as 3MF, and how many joints a ball can close |
| `import.mjs` | Noise against wanted bumps |
| `check-cad.mjs`, `tess.mjs`, `fuse-bars.mjs` | Tests with OpenCascade and Manifold. Copy them to a folder with `npm i --ignore-scripts occt-wasm manifold-3d` and the STEP files in `out/` |
| `bumps-patch.mjs` | Measures the bumps. Run it in a copy of `../skin-foam/trial` from commit `ac95f37` |
| `stills.html`, `stills.mjs <folder>` | The pictures of the two pages. A second word takes only pictures with that name |
| `stage.mjs` | Puts both pages, `index.html` and `next.html`, together in `.cache/exact-3d` |

Page check in Chrome at 390, 720 and 1200 pixels, light and dark: no errors, no missing pictures, nothing sticks out sideways.
