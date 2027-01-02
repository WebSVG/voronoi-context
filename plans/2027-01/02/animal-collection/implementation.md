Status: Open

# State

2 January 2027: survey and concept are ready for the owner. Nothing in the editor.

- [page/animals.js](page/animals.js) makes 12 sketches: soft-joined round parts as one formula, seeds on it, openings cut between them. No dependencies. [page/view.js](page/view.js) draws them, [page/worker.js](page/worker.js) builds beside the page.
- `node source/time.cjs`: 0.1 to 0.3 seconds for each animal on the owner's laptop, in Node with a coarse grid.
- `node source/exact.cjs`: how well smooth faces follow the formula, [data/exact.json](data/exact.json).
- `node source/stills.mjs <out.png> <options>`: pictures. `node source/look.mjs <folder>`: the page at 390 pixels, light, and 1200 pixels, dark, with every slider and button used once. No errors, no sideways scrolling.

The triangles of the sketches come from a grid and are for looking only. Not checked: closed solids, overhangs, standing, a print, a real phone.

## On the GitHub copy, 2 January 2027

Version `0268a06` holds all twelve: duck, turtle, elephant, whale, giraffe, cat, bear, fox, rabbit, owl, penguin, fish.

- **Tested:** every animal at both ends of every slider, with and without the disk (also 1 mm high), and on the way to the other animals. Each tested solid is closed and one piece, stands on the ground, and the disk is flat. The tests of all other shapes pass. The page was pressed through at 1280 and 390 px without errors.
- **Found on the way:** a disk of 1 mm got lost in the grid, so the grid has thin layers near the ground. On a large four-legged animal the feet stood outside the disk, so flat bars lead to them.
- **Standing,** computed for the plain shapes without the disk, openings at 60: giraffe tips at about 8 degrees, duck 9, elephant 11, rabbit 13, the others at 17 and more.
- **Not checked:** a print, overhangs and supports, a real phone, a tag under the disk.
- **Missing:** STEP.
- The library for 1000 designs takes over how animals are chosen. In the page they are one object, "Animal", with a picture for each.
