# A library of shapes in the outline section

Opened 28 December 2026. [State](implementation.md)

## Outcome

Between the simple outlines and Import, the editor offers a library of finished designs. A visible button with small pictures opens a window full of designs to scroll and choose from, at least 20 at the start. Each design has a reference, a title, a short story and a sentence on what one can do with it.

The owner wants a preselection first: which candidates stay and which go. **No editor code before that.**

![The 36 candidates](candidates.png)

The page to choose is [Shape library preselection](https://claude.ai/artifact/Cm72qUqeQuDhAWQRcRngBZ), private to the owner. Its choices are in its database, collection `picks`, one entry for each reference: `v` is `keep` or `drop`, `note` is free text. Copy them here when the owner has chosen.

## What impresses people, and why

| Finding | What follows for the library | Source |
| --- | --- | --- |
| Curved shapes attract people for their own sake | Round cells as a start | [Four experiments with abstract shapes](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4975689/) |
| Symmetry is preferred in shapes and faces, not in landscapes | Mirror animals seen from the front, leave free patterns free | [PeerJ 7078](https://peerj.com/articles/7078) |
| People look longest at very complex patterns, but like the middle best | Mostly 100 to 300 cells | [University of Sussex](https://www.sussex.ac.uk/research/full-news-list?id=71802) |
| Small veins in dragonfly wings follow a Voronoi model, shown on 232 species | Prefer things that have cells in nature | [Harvard](https://seas.harvard.edu/news/lord-wings) |
| A distorted grid looks like a sphere | Bulge, without shading | [Fondation Vasarely](https://www.fondationvasarely.org/cell-6/) |
| Cell patterns are established in jewellery and railings | Earrings, pendants | [Nervous System, Bridges 2024](https://archive.bridgesmathart.org/2024/bridges2024-2.html) |
| Animals, cars, vases, lamps, a hand fan and Christmas deer have high counters | These subjects are in the list | [MakerWorld](https://makerworld.com/en/more-models/Voronoi-3d-print-model-download), seen on 28 December 2026 |

Limits: MakerWorld shows two numbers without a label, and the list was sorted by relevance, so it is no ranking. Printables refused automatic reading. PeerJ was read only through search results. Trend articles for 2026 came mostly from shops, so they count little.

Claude's own impression from drawing the candidates: **the arrangement of the cells impresses more than the outline.** A sunflower with random cells is ordinary, with a spiral it is striking. The settings that helped most:

1. Small cells along the outline and in thin parts, large ones inside.
2. An arrangement taken from the thing itself: spiral, rings, rows, plates, mirror.
3. A large difference between small and large cells.
4. A thin gap of about 1% of the width, and round corners.
5. One strong colour on a dark frame.

## Choices for the editor

| Question | Recommendation | State |
| --- | --- | --- |
| Which candidates | The owner chooses on the page | Open |
| Where the button goes | Full width between Leaf and Import, with six small pictures and the number of designs | Proposed, mock-up on the page |
| What a click loads | The whole design with outline, cells, gaps and colours. Undo goes back | Proposed |
| Loading time | The designs are a file of their own, loaded when the window opens. 36 designs are 250 kB | Proposed |
| Settings | Step 1: fixed designs. Step 2: **Arrangement** (random, mirrored, spiral, rings, rows) and **Smaller cells at: outline** for every shape. Step 3: options of single shapes, such as the number of petals | Proposed |

Step 2 matters because today moving Evenness or pressing New pattern places the cells again at random, and the special arrangement is gone.

## Origin and licence

35 candidates are drawn in [source/shapes.mjs](source/shapes.mjs) from points and formulas. Nothing was traced or downloaded. No brands, film or game characters. The butterfly is taken from the [project page](https://homesmartmesh.github.io/projects/voronoi/) of the owner. Where its outline came from is not written down, so check that before it goes into the editor.

## Paths that would change

In `../voronoi`: a new data file and window in `app/`, `app/sections.js`, `app/main.js`, `app/style.css`, both guides. For step 2 also `engine/seeds.js` and `app/design.js`.

## Exit checks

- [x] At least 20 candidates with reference, title, story, use and picture.
- [x] Every candidate opens in the engine and exports SVG and DXF.
- [ ] The owner has chosen, and the choices are written here.
- [ ] The owner has decided about the button and the steps.
- [ ] The library works in both modes, both themes and on a phone.
