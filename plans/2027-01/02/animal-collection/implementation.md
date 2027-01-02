Status: Open

# State

2 January 2027: survey and concept are ready for the owner. Nothing in the editor.

- [page/animals.js](page/animals.js) makes 12 sketches: soft-joined round parts as one formula, seeds on it, openings cut between them. No dependencies. [page/view.js](page/view.js) draws them, [page/worker.js](page/worker.js) builds beside the page.
- `node source/time.cjs`: 0.1 to 0.3 seconds for each animal on the owner's laptop, in Node with a coarse grid.
- `node source/exact.cjs`: how well smooth faces follow the formula, [data/exact.json](data/exact.json).
- `node source/stills.mjs <out.png> <options>`: pictures. `node source/look.mjs <folder>`: the page at 390 pixels, light, and 1200 pixels, dark, with every slider and button used once. No errors, no sideways scrolling.

The triangles of the sketches come from a grid and are for looking only. Not checked: closed solids, overhangs, standing, a print, a real phone.
