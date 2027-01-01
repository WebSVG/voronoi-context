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

Menu C on the page shows modes anyway, so that the owner can compare.

## Rules for new buttons, proposed

1. At most ten things to touch in the first view of the panel, on a phone as well.
2. Two levels: a line with its value, and what opens below it. Nothing deeper.
3. A new function becomes another choice in an existing part. A new part needs the owner's OK.
4. What has no effect is not shown, or rests with one line that says why.
5. Choices with a look are pictures. Amounts are sliders. Number fields come one level deeper.
6. `count.mjs` runs after each change of the menu, and its numbers go into the plan.

## Where each kind belongs

| Kind | Examples | Place |
| --- | --- | --- |
| Start | Ready designs, own model | Top button |
| What it is | Object, surface, pattern | A line with its value, opens pictures |
| How much | Depth, cells, bar width | Sliders, always in sight, three at most |
| Look | Colours | A line with its value |
| Fine tune | Evenness, roundness, sizes, new pattern, exact numbers | One closed line |
| View | Turn, zoom, look inside, undo | On the picture |
| Take away | STL, later 3MF | Fixed, always in sight |

Today's relief with its 30 controls would split into Surface, with pictures, and Fine tune.
