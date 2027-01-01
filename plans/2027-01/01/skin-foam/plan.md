# Skin and Foam

Opened 1 January 2027. [State](implementation.md), [functions and other programs](functions.md), [menu](menu.md), [test report](test.md)

Outcome of this plan: the owner has chosen how the menu is built, and Skin can be built, with Foam in mind. **No editor code before that choice.**

The page to try is [Skin and Foam menus](https://claude.ai/artifact/WWK6mPvjLsUmZfZeUC9m7H), private to the owner. Its source is in [page/](page/). `node source/stage.mjs` puts it together in `.cache/skin-foam`.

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
| Menu A, B, C or D | **Open, owner.** Recommended: B |
| Depth as one slider from Skin to Foam | Proposed after the owner's question |
| One menu, no modes, at most ten things at first | Proposed |
| No new library. Two functions in our own Rust: roll and grid | Proposed, technical |

## Order of work after the choice

1. Skin around objects, by rolling: vase, pot, lamp, bowl, bracelet, with today's reliefs. Exact, light and fast, and it reuses 2D designs.
2. Grid: ball and Depth.
3. Own model: STL import.
4. Ready designs that were postponed: lamp, vase, bracelet, loose stones. Each with the step that makes it possible.

## Exit checks

- [x] Libraries, other programs and functions are compared.
- [x] The functions are tested and measured, with limits written down.
- [ ] The owner chose a menu.
- [ ] The chosen menu is drawn in detail, also with the parts of today's Height.
- [ ] A rolled and a foam file were opened in a slicer.
