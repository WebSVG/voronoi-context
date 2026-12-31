# Ready designs in 3D

Outcome of this plan: a page of large pictures in the 3D page, like **Ready designs** in 2D, with finished objects whose settings are all well tuned.

Asked by the owner on 31 December 2026, see [owner-words.md](../../../../owner-words.md): think from a finished product or a piece of art, then find out how it fits our model. New settings are fine where a design needs them.

The proposals are on the page [Ready designs in 3D](https://claude.ai/artifact/YE7T9nxMH7X5Nimni7PzU1), private to the owner. The first proposals are there, made before the settings below were final. Its database holds the answers in `answers`: one entry for each id in [page/texts.js](page/texts.js) with `v` as `keep`, `drop` or empty, and `note`. Copy them here when the owner has chosen.

## The 20 designs

| | To use | Wall and window | Shelf and gifts |
| --- | --- | --- | --- |
| Claude's pick for the first set | Whirl bowl, slanted pen holder, giraffe tray | Church window, butterfly in flight, moon with craters | Giant's Causeway, sunflower in bloom, lotus, nautilus |
| Others | Paint palette, pebble soap dish | Colour wheel, honeycomb skyline, dunes in the wind, curved skull mask | Sea turtle, cushion heart, fish with real scales, standing cat |

| | | |
| --- | --- | --- |
| ![Whirl bowl](page/pic/bowl.jpg) | ![Butterfly in flight](page/pic/butterfly.jpg) | ![Lotus](page/pic/lotus.jpg) |
| ![Giant's Causeway](page/pic/causeway.jpg) | ![Sunflower](page/pic/sunflower.jpg) | ![Giraffe tray](page/pic/tray.jpg) |

Settings are in [page/designs.js](page/designs.js), stories and uses in [page/texts.js](page/texts.js), sizes and triangles in [source/facts.json](source/facts.json). Lamp shade, net vase, bracelet and loose stones are also on the page, marked as needing Skin or Foam.

## New settings they need

| Setting | What it does | Designs |
| --- | --- | --- |
| Colours by height | A few colours from the lowest to the highest cell | 9 |
| More places to be highest | Far from the edge, soft hills, once around | 7 |
| Bend | Bowl, fold, wave or arch, with one slider in mm | 6 |
| Rise | Pebbles, facets and bars climb too, not only columns | 6 |
| Standing view | Shows a piece upright. The file stays flat | 3 |
| Hollows | A fifth look: each cell is a smooth dip | 2 |
| Raised rim | The outer bar stands up as an edge | 2 |
| Direction of the facets | Outwards, inwards or to one side | 2 |

All work with every outline. They keep to the rule of the owner: choices and sliders, no points to move.

## How the parts combine

Asked by the owner: combining is designed on purpose, not something that just happens.

![Every relief with every form, and a ready design with one part swapped at a time](combine.png)

| Part | Choices | When it is swapped, this stays |
| --- | --- | --- |
| Shape | Box, round, arch, leaf, the library, an own SVG | Pattern, colours, relief, form. Bars adapt if they no longer suit the cells |
| Pattern | Free cells and the patterns of the library | Shape, relief, form |
| Relief | Raised, blocks, pebbles, facets, hollows. Each remembers its own height | Everything else |
| Highest | Level, middle, edge, cushion, right, around, hills, by chance, with a climb in mm | Everything else |
| Form | Flat, bowl, dome, arch, fold, wave, with one slider in mm | Everything else |
| Colours | Of the drawing, or from low to high | Everything else. New colours of a pattern count over low to high |

What makes no sense is never forbidden and never changes another setting. It rests, is grey, and comes back:

| Mix | What happens |
| --- | --- |
| Lift with raised or hollows | Rests. These have no single cells to lift |
| Climb with Level | Rests. There is no place to climb to |
| Direction of the roofs without facets | Hidden |
| How far, with Flat | Rests |
| Floor 0 with single cells and a form or a rim | 1 mm of floor is used, so that the cells hold together. The page says so |
| Colours from low to high with Level | They go from the edge to the middle. The page says so |
| Colours of the cells with Raised and floor 0 | Rest. The cells are open, only the bars have a colour. The page says so |

A ready design in 3D replaces all parts, or brings only its relief and form to the user's own drawing. A ready design of 2D has no relief, so the relief and form of the user stay.

## Decisions

| Decision | State |
| --- | --- |
| Which designs stay | Decided by the owner: all 20. Lamp, vase, bracelet and loose stones follow with Skin and Foam |
| Parts combine by design | Asked by the owner, built as above |
| 2D and 3D are one design, no copy | Decided by the owner. A copy would make "swap any part" stop at the switch |
| All new settings are visible, none hidden under More | Claude's choice, to be tried by the owner |
| Look of the 2D and 3D button | Decided: two halves, [A of the mock](../switch-2d-3d/plan.md) |

## Exit checks

- [x] Each design is a real, closed shape.
- [x] The owner has chosen, and the choices are written here.
- [x] The chosen designs are on the GitHub copy.
- [ ] The owner has tried the combinations on the GitHub copy.
- [ ] One bent and one flat design were printed.
