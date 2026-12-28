# A library of shapes in the outline section

Opened 28 December 2026. [State](implementation.md)

## Outcome

Between the simple outlines and Import, the editor offers a library of finished designs. A visible button with small pictures opens a window full of designs to scroll and choose from, at least 20 at the start. Each design has a reference, a title, a short story and a sentence on what one can do with it.

The owner wants a preselection first: which candidates stay and which go. **No editor code before that.**

![The 36 candidates](candidates.png)

The page to choose is [Shape library preselection](https://claude.ai/artifact/Cm72qUqeQuDhAWQRcRngBZ), private to the owner. Its database holds the first choices in `picks` (`keep` or `drop`) and the choice between two versions in `cells` (`new` or `first`), one entry for each reference with a free `note`. Copy them here when the owner has chosen.

## What the owner chose

On 28 December 2026 the owner kept 30 of 36.

- **Dropped:** A07 Elephant, A10 Octopus, H10 Roadster, I04 Radiolarian, P02 Monstera leaf, P04 Feather.
- **Why:** too edgy, or the Voronoi cells add nothing, as with small regular cells that are only placed.
- **What impresses most:** cells that match the outline of the shape. The owner's way to get there: define the outer shape first, then try many more places for each cell and weigh them against constraints.

## Cells that follow the outline

![The second version](second-version.png)

22 of the 30 have new cells. The other 8 keep their own order: sunflower, ginkgo, nautilus, bulge, vortex, dunes, giraffe coat, mandala. [source/follow.mjs](source/follow.mjs) does it:

1. For each place it measures the distance to the edge and the thickness of the shape there. Holes are edges too.
2. From both follow whole rows along the edge, small outside and larger inside, which fill the thickness exactly. A thin part gets one row.
3. 9,000 places are scored: near the middle of a row, with room to the neighbours in proportion to the cell size. The best gets the next centre until nothing fits.
4. Each centre then tries 360 small moves and keeps those that improve the score.

The classic editor had the start of this: many samples for each seed, and a cost for being near the path or a neighbour. New are the thickness, the rows and the moves.

What the figures say: walls between cells should meet the outline at a right angle. The mean difference from it, with first and second version, went from 10.2° to 6.0° for the dragonfly, 10.4° to 5.9° for the lamp and 16.0° to 8.7° for the panel, but got worse for some, such as the stag (8.4° to 16.9°) and the bauble (6.6° to 12.4°). So this figure alone doesn't show what the eye sees. The pictures decide. `node --no-warnings compare.mjs` shows both.

It takes 1 to 12 seconds for a design. In the editor it has to be faster, for example with fewer places or outside the main thread.

## The classic options and the sampling

The owner asked on 28 December 2026 if the classic options next to Import can improve something, and if sampling belongs in More. The owner is not a fan of these options, and finds the sampling complicated and able to break the app.

| Classic option | What it does | Proposal |
| --- | --- | --- |
| Seeds: `avoid_path` | Centres inside and outside, away from the path, so walls run roughly along it | Keep the idea. "Follow the outline" goes further with it |
| Seeds: `inside`, `ignore` | Centres only inside, or placed without looking at the path | Leave out |
| Cells: `in_cells`, `all` | Whole cells, which can cross the outline | Leave out. The new editor always ends cells at the outline |
| Cells: `cut_off` | A sharp cut with `clipPath`, which Fusion 360 can't read | Leave out. The new editor rounds the cut corners |
| Number of samples | A free number without a limit. More follows the path better, but takes longer | No number, not in More either. A fixed safe amount inside |

What the user would see is one choice in Cells, **Follow the outline**, on or off. It stays out of More because it gives the most impressive result. State: approved and built.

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
| Which candidates | 30 of 36 | Decided by the owner on 28 December 2026 |
| First or new cells, for 22 designs | New | Both for dragonfly, owl, lamp shade, hand fan, moon and church window, decided by the owner on 28 December 2026. New for wall clock and skull, chosen on the page. New for the other 14. The owner was asked about them and answered "all good" |
| **Follow the outline** as a way to place cells for every shape, imported ones too | Yes, after it is fast enough. It would replace the idea of "Smaller cells at: outline" below | Approved by the owner on 28 December 2026 ("please proceed"), built |
| Where the button goes | Full width between Leaf and Import, with six small pictures and the number of designs | Approved the same day, built |
| What a click loads | The whole design with outline, cells, gaps and colours. Undo goes back | Approved, built |
| Loading time | The designs are a file of their own, loaded when the window opens. 36 designs are 250 kB | Changed: each design and picture is a file of its own, so a click loads about 6 kB |
| Settings | Step 1: fixed designs. Step 2: **Arrangement** (random, mirrored, spiral, rings, rows) and **Smaller cells at: outline** for every shape. Step 3: options of single shapes, such as the number of petals | Proposed |

Step 2 matters because today moving Evenness or pressing New pattern places the cells again at random, and the special arrangement is gone.

## Origin and licence

35 candidates are drawn in [source/shapes.mjs](source/shapes.mjs) from points and formulas. Nothing was traced or downloaded. No brands, film or game characters. The butterfly comes from the [home website project](https://homesmartmesh.github.io/projects/voronoi/). The owner confirmed on 28 December 2026 that both projects and the butterfly are the owner's.

## Paths that would change

In `../voronoi`: a new data file and window in `app/`, `app/sections.js`, `app/main.js`, `app/style.css`, both guides. For step 2 also `engine/seeds.js` and `app/design.js`.

## Exit checks

- [x] At least 20 candidates with reference, title, story, use and picture.
- [x] Every candidate opens in the engine and exports SVG and DXF.
- [x] The owner has chosen, and the choices are written here.
- [x] The owner has chosen between first and new cells.
- [x] The owner has decided about the button and the first step.
- [x] The library works in both modes, both themes and on a simulated phone.
- [x] The owner has tested it on the GitHub copy and said yes to Firebase.
