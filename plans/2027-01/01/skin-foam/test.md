# Test report

1 January 2027, on omni, with a trial in Rust that is not editor code. Two functions were enough for everything.

| Function | For | How |
| --- | --- | --- |
| Roll | Vase, pot, lamp, bowl, bracelet | The flat cells go around the object with equal angles, and the left end meets the right one. Exact edges, few triangles |
| Grid | Ball, own model, thick pieces, everything with depth | A distance is asked at the points of a fine grid, and the surface is laid between inside and outside |

## Cost

Milliseconds for one change, in Chrome, in one worker, middle of three runs. 3× slower stands for an average computer, 6× for a weak phone. Rough is the coarser shape shown while a slider moves.

| Shape | Triangles | omni | 3× slower | 6× slower | Rough, 1× / 3× / 6× |
| --- | --- | --- | --- | --- | --- |
| Vase, rolled, open, 130 cells | 29,530 | 11 | 28 | 64 | |
| Vase, rolled, pebbles, 130 | 82,184 | 12 | 33 | 73 | |
| Vase, rolled, open, 1000 | 149,222 | 103 | 304 | 654 | |
| Ball, skin, 70 | 105,384 | 68 | 214 | 519 | 25 / 74 / 180 |
| Ball, sponge | 275,452 | 167 | 504 | 1,245 | 40 / 139 / 338 |
| Ball, foam | 306,564 | 143 | 517 | 1,238 | 41 / 145 / 345 |
| Vase, foam, 130 | 439,700 | 225 | 972 | 2,008 | 64 / 233 / 553 |
| Cube, closed bubbles, 70 | 392,596 | 106 | 393 | 950 | 30 / 108 / 269 |
| Heart of bubbles, 300 | 293,568 | 198 | 774 | 1,713 | 69 / 250 / 609 |
| Own model of 72,000 triangles, skin | 99,744 | 181 | 665 | 1,635 | 101 / 371 / 896 |

- One WebAssembly version is enough. An earlier build without SIMD was only 10 to 20 % slower.
- The trial file is 200 kB, before compression.
- Foam has ten times the triangles of a rolled skin, so its files are large.

## The bumps

The owner saw bumpy bars as soon as Depth leaves Skin. They are in the shape, not in the display, so they would be in the file and in the print. The same piece of the vase, close up:

| Exact, rolled | Grid 1.7 mm, while a slider moves | Grid 0.85 mm | Grid 0.42 mm |
| --- | --- | --- | --- |
| ![Exact](page/pic/bump-exact.webp) | ![1.7 mm](page/pic/bump-grid-rough.webp) | ![0.85 mm](page/pic/bump-grid.webp) | ![0.42 mm](page/pic/bump-grid-fine.webp) |
| 32,538 triangles | 31,268 | 136,408 | 574,156 |

The grid asks for a distance only at its points and lays the surface between them. A sharp edge that runs across the grid becomes a staircase. A finer grid makes it smaller and never removes it, and each halving costs four times the triangles. So the grid breaks the principle of the 2D editor, where the cells are solved exactly. **It is stopped.**

Rolled objects don't have the problem: their cell edges are solved exactly on the strip. Triangles come only at the end, from the exact curve, as fine as wanted. For Foam an exact way exists in principle too: cells in space are bodies with flat sides, and their corners and edges can be solved like the lines in 2D. Not tried.

**Double net did not split on the vase.** The inner net may go only half a cell deep. With 150 cells that is 5.1 mm, and the two nets need 4.8 mm, so the gap is 0.3 mm, less than the grid can show. The name on the slider came too early as well: it began at 6 of 100, before there was any gap. A double net should have its own gap in mm, not half a cell, and its name should appear only with the gap.

**Sponge and Foam differ only in depth.** Sponge is hollow in the middle, Foam is full.

## The way from Skin to Foam

![Skin](page/pic/cut0.webp) ![Double net](page/pic/cut1.webp) ![Sponge](page/pic/cut2.webp) ![Foam](page/pic/cut3.webp)

The first theory: one division of space with fixed centres, one layer of them on the surface and the others below, and the depth only decides how much is kept. It holds with two changes.

1. **The centres below stay at least 0.85 cell widths away from the skin.** Then they never show outside. Share of the surface that belongs to a deeper cell: ball and duck 0.00 %, lamp 0.07 %, cube 0.14 %, heart 3.4 %. At 0.5 cell widths it was 2.4 to 4.5 %.
2. **Bubbles are added whole and are never cut.** Keeping everything down to a depth fails around half a cell: the cut runs along the border between two layers, and the inside becomes an almost closed sheet. The ball had 47.7 cm³ at 9 mm, more than the full foam with 44.6.

So up to half a cell deep only the skin's own centres count, and the net gets a twin inside, joined by rods. After that the bubbles below are added one by one, the nearest first.

| Place on the slider, rods | 0 | 17 | 34 | 36 | 60 | 80 | 100 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ball, cm³ | 15.6 | 32.0 | 31.5 | 34.1 | 40.0 | 42.9 | 44.6 |
| Lamp, cm³ | 20.3 | 40.2 | 41.5 | 45.8 | 57.9 | 63.6 | 68.0 |
| Vase, cm³ | 27.5 | 40.4 | 48.6 | 52.1 | 63.7 | 69.8 | 74.6 |

The material rises all the way, except for a tiny dip of the ball between 17 and 34.

The thin end looks as good as a pattern made on the surface. Rolled and made in space from the same centres, 0 to 2.6 % of the surface lies in another cell, so the change from one function to the other at the start of the slider is hardly visible.

Where it is not smooth:

- **Closed bubbles jump.** Open tubes become closed bubbles at half a cell. The ball goes from 48 to 91 cm³, and light no longer passes. No rule avoids this, because a bubble is either open or closed.
- **Closed surfaces hide the inside.** With pebbles, raised bars or hollows, Depth has no visible effect, so it rests.
- **Thin parts fill first,** such as the beak and tail of the duck.
- **The heart** has a sharp notch, where a few deeper cells show outside.

## Flat designs around an object

![Flat](page/pic/flat-dragonfly.svg) ![Rolled](page/pic/rolled-dragonfly.webp)

Patterns of the 2D editor, with the same centres. The ends always join. Where they meet, cells adapt to their new neighbours, so a strict pattern such as the honeycomb can be uneven there, unless the width fits a whole number of cells. This would also answer the wish for [seamless tiling](../../../ideas.md).

## Faults, and what is not tested

| Test | Result |
| --- | --- |
| 1,200 mixes of rolled objects | All closed |
| 224 mixes on the grid | 223 closed. A heart with pebbles has 4 open edges, to be fixed |
| The way from Skin to Foam, 4 shapes, 56 steps | All closed. The duck with rods has 41 edges where two pieces touch along a line |
| Own outline with closed bubbles | Closed, 8 such edges |
| A model with every 100th triangle missing | Closed result |

Not tested: a slicer, a print, a real phone, Safari, Firefox, and a real STL file. The own model was a duck made by the trial itself.
