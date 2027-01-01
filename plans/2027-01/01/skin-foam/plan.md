# Skin and Foam

Opened 1 January 2027. [State](implementation.md), [functions and other programs](functions.md), [menu](menu.md), [export](export.md), [test report](test.md)

Outcome of this plan: the menu of the 3D page is drawn in detail, and Skin can be built, with Foam in mind. The owner chose menu B on 1 January 2027. **No editor code yet.** Our own shapes stay exact up to the export, without a grid. The owner chose this, way A in [Exact shapes in 3D](../exact-3d/plan.md).

The page to try is [3D menu and export](https://claude.ai/artifact/WWK6mPvjLsUmZfZeUC9m7H), private to the owner. Its source is in [page/](page/). `node source/stage.mjs` puts it together in `.cache/skin-foam`.

## Answers to the owner's questions

| Question | Answer |
| --- | --- |
| Start from ready designs, or turn an existing one into foam? | Both. A ready design is only a filled-in recipe. Any design can be made deeper |
| Is foam a totally different project? | No. Foam is the deep end of Skin, one setting called Depth |
| Is it compatible with height and 2D? | Around a vase, pot, lamp, bowl or bracelet, yes: the same cells are rolled, also cells moved by hand. A ball or an own model takes the style and gets new cells. What does not apply rests and comes back |
| A smooth middle between skin and foam? | Yes: Skin, Double net, Sponge, Foam. It needs a rule of its own, see [the way from Skin to Foam](test.md#the-way-from-skin-to-foam) |
| Simple, medium and advanced modes? | No, stay progressive, with two levels at most. Reasons in [menu.md](menu.md) |

![One design](diagrams/one-design.svg) ![Pages and functions](diagrams/pages-functions.svg)

This replaces two statements of [Going 3D](../../../2026-12/31/going-3d/plan.md): that Skin takes only the style of a 2D design, and that Skin needs a grid everywhere.

## The four menus

The page with all four is in commit `ac95f37`.

| Menu | Idea | Things to touch at first on a phone | In all |
| --- | --- | --- | --- |
| A Three doors | Height, Skin and Foam are separate menus with a design each | 14 | 87 |
| **B One recipe** | One line for each part, with its value. Depth goes from Skin to Foam | 6 | 46 |
| C Levels | A switch: Simple, More, All | 9 | 44 |
| D On the picture | The shape fills the screen, one setting at a time | 9 | 49 |

Counted by the page itself at 390 pixels, without the two buttons on the picture. B is recommended: the fewest things at first, all values in sight, and Foam adds one slider instead of a menu. D has the best picture on a phone. Its full-size view could be added to B later.

## Decisions

| Decision | State |
| --- | --- |
| Skin first, Foam thought through alongside | Owner, 1 January 2027 |
| Menu A, B, C or D | **B, One recipe.** Decided by the owner, 1 January 2027 |
| Only one section open at a time, on the same screen | Owner, 1 January 2027. In the mock |
| A full-page export that shows what is kept and lost | **Section of version 1, full page of version 2,** with the design file as a column. Decided by the owner, 1 January 2027. [export.md](export.md) |
| Resolution in mm, triangles as the consequence | Owner. As the largest error, from 0.5 to 0.005 mm: proposed |
| The model grows: load on attention, side or full screen | Asked by the owner. First version in [Menu model](../../../../specification/menu-model.md#attention-a-first-model) |
| Count all actions as a tree, and keep the count up to date | Asked by the owner. [Menu model](../../../../specification/menu-model.md). Since then a design document of its own, without reports unless asked |
| Build Skin and Double net with menu B, first vase and lamp shade | Allowed by the owner, 1 January 2027, on the GitHub copy only. It follows every experiment from now on. On Firebase since the evening of that day, with the owner's OK |
| Export is a section like the others, not fixed at the bottom | Decided by the owner, 1 January 2027 |
| What comes next: STEP for flat pieces and the other surfaces, then Foam, starting with the ball | Approved by the owner, 1 January 2027 |
| After the ball: foam in the wall of the vase, with one Depth slider from one net over the Double net to foam | Recommended by Claude and built on the GitHub copy. Depth moved from Extras to Surface. Not yet confirmed by the owner |
| Rare functions as extras, switched on when needed | Liked by the owner. Which ones: open. Proposed first: Depth, exact numbers |
| Exact numbers are always on, not an extra | Decided by the owner, 1 January 2027 |
| The 3MF picture in the Export section shows the colours | Asked for by the owner, 1 January 2027 |
| The settings of an object get a place of their own, apart from the other settings | Wish of the owner, 1 January 2027. Three mock-ups come first, the page stays as it is until a choice |
| Inside: Auto, One net, Two nets or Foam, apart from the depth | Decided by the owner, 1 January 2027, and built the same day. Auto is the default and changes with the depth. Without Auto the choice is free, and the Depth slider stops where it is not possible |
| No resolution limit, as in 2D: shapes stay formulas as long as possible | Guiding principle of the owner. The bumps of the grid are not acceptable |
| The grid | **Given up** for our own shapes, with the owner's choice of way A |
| Objects with a few sliders of their own | Idea of the owner for later. Claude agrees, and it works in the mock |
| A cutting plane with X, Y, Z and a slider | Asked by the owner. Works in the mock |
| Depth as one slider from Skin to Foam | Proposed after the owner's question |
| One menu, no modes, at most ten things in the panel at first | Proposed, fits the owner's choice of B |
| No new library. Two functions in our own Rust: roll and grid | Proposed, technical |

## Order of work after the choice

1. Skin around objects, by rolling: vase, pot, lamp, bowl, bracelet, with today's reliefs. Exact, light and fast, and it reuses 2D designs.
2. Ball and Depth, after the survey on exact geometry.
3. Own model: STL import, after the same survey.
4. Ready designs that were postponed: lamp, vase, bracelet, loose stones. Each with the step that makes it possible.

## Exit checks

- [x] Libraries, other programs and functions are compared.
- [x] The functions are tested and measured, with limits written down.
- [x] The owner chose a menu: B.
- [x] The chosen menu is drawn in detail and counted.
- [ ] The owner agreed to the limits and to what is an extra.
- [ ] The owner chose a version of the export.
- [ ] The remaining settings of today's Relief and Form have their place in it.
- [ ] A rolled and a foam file were opened in a slicer.
