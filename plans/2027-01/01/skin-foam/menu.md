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
| Looked at | The sum of what is in reach on the way to an action. A simple measure of effort. It assumes that somebody new looks at everything once |

| | Today | B | B with both extras |
| --- | --- | --- | --- |
| All actions | 89 | 83 | 88 |
| In reach at the start | 76 | 22 | 27 |
| Of these in the panel | 53 | 10 | 15 |
| Most in reach at once | 89 | 26 | 31 |

Today's 89 and 76 come from the count above. B is not complete: some settings of today's Relief and Form still have to find their place, under Surface and Fine tune.

An opened part takes the place of the list, so the two don't add up. Opening it below its line, as in the first mock, would put up to 21 actions in the panel in place of 11.

| View | In the panel or page | In reach in all |
| --- | --- | --- |
| Start | 10 | 22 |
| Ready designs | 9 | 9 |
| Object | 8 | 20 |
| All objects | 9 | 9 |
| Pattern | 11 | 23 |
| Surface | 6 | 18 |
| Colours | 11 | 23 |
| Fine tune | 7 | 19 |
| Extras | 4 | 16 |
| Settings | 10 | 25 |
| Look from | 10 | 25 |
| Cut | 10 | 26 |

| Task | Today | B | Taps before it |
| --- | --- | --- | --- |
| More cells | 76 | 22 | 0 |
| Wider bars | 76 | 22 | 0 |
| Pebbles in place of a net | 76 | 28 | 1 |
| Honeycomb | 76 | 33 | 1 |
| A higher vase | not there | 30 | 1 |
| A bowl in place of the vase | not there | 39 | 2 |
| Rounder corners | 76 | 29 | 1 |
| Look inside | not there | 26 | 1 |

More levels are not better by themselves. [Nielsen Norman Group](https://www.nngroup.com/articles/flat-vs-deep-hierarchy/) finds deep trees harder to use, and both extremes bad. So frequent actions stay at the start, and only choices with many pictures and rare settings go one tap deeper.

## Limits for new buttons, proposed

1. The panel has at most 10 actions at the start, and the whole page at most 25.
2. An opened part replaces the list and has at most 12.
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
| Take away | STL, later 3MF | Fixed, always in sight |

Today's relief with its 30 controls would split into Surface, with pictures, and Fine tune.
