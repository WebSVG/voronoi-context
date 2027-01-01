# Menu: how many buttons, and how to keep them in check

Counted in Chrome on 1 January 2027 with [count.mjs](source/count.mjs).

## Today

| Page | All | Visible without opening anything | In the first view, 1280 × 800 | In the first view, phone 390 × 844 |
| --- | --- | --- | --- | --- |
| 2D | 87 | 73 | 43 | 24 |
| 3D | 89 | 76 | 47 | 25 |

| Kind | 2D | 3D |
| --- | --- | --- |
| Actions | 26 | 24 |
| Choices | 22 | 37 |
| Sliders | 11 | 9 |
| Number fields | 13 | 9 |
| Ticks | 5 | 2 |
| Colours | 2 | 2 |
| Icons at the side | 8 | 6 |

In 3D: relief 30, colours 15, form 10, top bar 10, on the stage 7, icons 6, cells 5, choose 3, view 2, save 1. **Relief alone holds a third.** Skin and Foam added in the same way would bring about 40 more, an estimate.

## Modes or progressive?

Progressive, without modes.

- A mode asks for a decision before the work starts, and hides where a function is. Somebody who misses a function must first guess its level.
- Two levels usually work, more usually don't, and the name must say what is behind it ([Nielsen Norman Group](https://www.nngroup.com/articles/progressive-disclosure/)).
- [PrusaSlicer](https://help.prusa3d.com/article/simple-advanced-expert-modes_1765) has Simple, Advanced and Expert, and marks each setting with a colour. It has hundreds of settings for people who use it every week. We have about 90, for people who come once.

The owner compared it with a menu with modes, and chose B, without them.

## The tree of actions

![Tree of actions](diagrams/menu-tree.svg)

An action is anything to touch: a button, a picture to choose, a slider or a field. The tree is data, in [tree.js](page/tree.js). The mock is compared with it, view by view, by `check.mjs`. So the tree can't drift away from the page.

| Measure | What it says |
| --- | --- |
| All | How much the page can do |
| In reach | What can be touched right now, without opening anything, also when it needs scrolling. This is the focus we ask for, and **the number to keep small** |
| Taps | How many openings lie before an action |
| Attention | What somebody takes in on the way to an action and back. See below |

| | Today | B | B with both extras |
| --- | --- | --- | --- |
| All actions | 89 | 95 | 100 |
| In reach at the start | 76 | 22 | 27 |
| Of these in the panel | 53 | 10 | 15 |
| Most in reach at once | 89 | 31 | 36 |

Today's 89 and 76 come from the count above. All is higher than today since the full-page export has 12 actions of its own. B is not complete: some settings of today's Relief and Form still have to find their place, under Surface and Fine tune.

**One section open at a time,** wish of the owner, 1 January 2027. The list stays where it is, and opening a section closes the one before. So more is in reach than when the part took the place of the list, 31 at most in place of 26, but nobody loses their bearings. The line that was tapped stays under the finger, as far as the section fits.

| View | In the panel or page | In reach in all |
| --- | --- | --- |
| Start | 10 | 22 |
| Ready designs | 9 | 9 |
| Object | 16 | 28 |
| All objects | 9 | 9 |
| Pattern | 19 | 31 |
| Surface | 14 | 26 |
| Colours | 19 | 31 |
| Fine tune | 15 | 27 |
| Extras | 12 | 24 |
| Export | 14 | 26 |
| Export, full page | 9 | 9 |
| Settings | 10 | 25 |
| Look from | 10 | 25 |
| Cut | 10 | 26 |

### Attention, a first model

The owner wants the model to grow: load on attention, full screen or side. A first version is in `attention()` in [tree.js](page/tree.js). It adds up:

| Part | Counts |
| --- | --- |
| Every action that is new to the eye | 1 |
| What was seen before and stayed in its place | 0.25 |
| A section opens in the list | 0 |
| The side is replaced by something else | 4 |
| A full screen | 8 |

The way back to the object counts too. **The weights are guesses.** They need a test with a few people.

| Task | Part replaces the list | One section open | Taps before it |
| --- | --- | --- | --- |
| More cells | 22 | 22 | 0 |
| Wider bars | 22 | 22 | 0 |
| Pebbles in place of a net | 44 | 32 | 1 |
| Honeycomb | 49 | 37 | 1 |
| A higher vase | 46 | 34 | 1 |
| A bowl in place of the vase | 67 | 66 | 2 |
| Rounder corners | 45 | 33 | 1 |
| Look inside | 32 | 32 | 1 |
| A file for CAD | 65 | 63 | 2 |

It says: one open section costs less than a part that replaces the list, and a full screen is dear. A full screen must be worth it: many pictures, or an export that explains what is lost.

More levels are not better by themselves. [Nielsen Norman Group](https://www.nngroup.com/articles/flat-vs-deep-hierarchy/) finds deep trees harder to use, and both extremes bad. So frequent actions stay at the start, and only choices with many pictures and rare settings go one tap deeper.

## Limits for new buttons, proposed

1. The panel has at most 10 actions at the start, and the whole page at most 25.
2. Only one section is open at a time, and the list stays. A section has at most 12. This is the owner's wish, the 12 is proposed.
3. At most two taps to any function.
4. A rare function that would add to the first view is an extra, off until it is switched on.
5. A new function becomes another choice in an existing part. A new part needs the owner's OK.
6. What has no effect rests, with one line that says why.
7. Choices with a look are pictures, amounts are sliders.
8. After each change of the menu, `tree.mjs` and `check.mjs` run, and the numbers here are updated.

## Where each kind belongs

| Kind | Examples | Place |
| --- | --- | --- |
| Start | Ready designs, own model | Top button |
| What it is | Object, surface, pattern | A line with its value, opens pictures |
| How much | Depth, cells, bar width | Sliders, always in sight, three at most |
| Look | Colours | A line with its value |
| Fine tune | Evenness, roundness, sizes, new pattern, exact numbers | One closed line |
| View | Turn, zoom, cut | On the picture |
| Form of an object | Height, widest place, neck, wall | Sliders behind Object, at most five |
| Extra | Depth, exact numbers, later own model, moving cells, 3MF | Switched on under Extras |
| Take away | STEP, 3MF, STL, the design | Export, fixed and always in sight. Opens a full page, see [export.md](export.md) |

Today's relief with its 30 controls would split into Surface, with pictures, and Fine tune.
