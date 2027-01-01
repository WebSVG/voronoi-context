Status: Open

# State

1 January 2027, by Claude: research, trials and report are done. Waiting for the owner's choice of A, B or C. No editor code, nothing on the two sites.

Next with A: the trial of foam in a ball and a vase, then a STEP file in a real CAD program.

## The scripts

Results go into a folder you name, best in `.cache/`. Needs Node.js 24.

| Path in `source/` | What it does |
| --- | --- |
| `make.mjs <folder>` | Writes the four STEP files and `info.json` with their volumes |
| `step.mjs` | The STEP writer |
| `solids.mjs`, `foam-solid.mjs` | The shapes: 2D design with thickness, skin and double net on a vase, foam in a block |
| `foam.mjs <folder>` | The bars as 3MF, and how many joints a ball can close |
| `import.mjs` | Noise against wanted bumps |
| `check-cad.mjs`, `tess.mjs`, `fuse-bars.mjs` | Tests with OpenCascade and Manifold. Copy them to a folder with `npm i --ignore-scripts occt-wasm manifold-3d` and the STEP files in `out/` |
| `bumps-patch.mjs` | Measures the bumps. Run it in a copy of `../skin-foam/trial` from commit `ac95f37` |
| `stills.html`, `stills.mjs <folder>` | The pictures of the page. `stills.mjs` was tidied up afterwards and not run again |
| `stage.mjs` | Puts the page together in `.cache/exact-3d` |

Page check in Chrome at 390, 720 and 1200 pixels, light and dark: no errors, no missing pictures, nothing sticks out sideways.
