# Ready designs in 3D

Outcome of this plan: a page of large pictures in the 3D page, like **Ready designs** in 2D, with finished objects whose settings are all well tuned.

Asked by the owner on 31 December 2026, see [owner-words.md](../../../../owner-words.md): think from a finished product or a piece of art, then find out how it fits our model. New settings are fine where a design needs them.

The proposals are on the page [Ready designs in 3D](https://claude.ai/artifact/YE7T9nxMH7X5Nimni7PzU1), private to the owner. Each object can be turned, and has Keep and Drop. Its database holds the answers in `answers`: one entry for each id in [page/texts.js](page/texts.js) with `v` as `keep`, `drop` or empty, and `note`. Copy them here when the owner has chosen.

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

## Decisions

| Decision | State |
| --- | --- |
| Which designs stay | Open, on the page |
| Which settings are built | Follows from the designs that stay |
| Whether a setting is also shown to people, or only used by ready designs | Open. Proposed: Bend, Hollows, Raised rim and Colours by height are shown, the others are under More |

## Exit checks

- [x] Each design is a real, closed shape.
- [ ] The owner has chosen, and the choices are written here.
- [ ] The chosen designs are on the GitHub copy.
- [ ] One bent and one flat design were printed.
