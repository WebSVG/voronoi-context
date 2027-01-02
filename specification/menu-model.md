# Menu model: how many actions, and how much focus they ask for

A design document for the menu of the 3D page. Wish of the owner, 1 January 2027: keep it up to date and use it for every change of the menu. **Don't report the numbers unless the owner asks. Tell the owner only when something looks odd,** such as a limit that is broken or a section that keeps growing.

The numbers below were measured on the mock. Measure again on the real page after each change, see the state at the end.

## The tree of actions

![Tree of actions](../plans/2027-01/01/skin-foam/diagrams/menu-tree.svg)

An action is anything to touch: a button, a picture to choose, a slider or a field. The tree is data, in [tree.js](../plans/2027-01/01/skin-foam/page/tree.js). The mock is compared with it, view by view, by `check.mjs`. So the tree can't drift away from the page.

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
| Export | 14 | 26 |
| Export, full page | 9 | 9 |
| Settings | 10 | 25 |
| Look from | 10 | 25 |
| Cut | 10 | 26 |

### Attention, a first model

The owner wants the model to grow: load on attention, full screen or side. A first version is in `attention()` in [tree.js](../plans/2027-01/01/skin-foam/page/tree.js). It adds up:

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
2. Only one section is open at a time, and the list stays. A section has at most 12. This is the owner's wish, the 12 is proposed. On the GitHub copy the section Style has up to 15 since 2 January 2027: 12 styles as pictures, the way back, Patterns and New cells.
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
| Fine tune | Evenness, roundness, sizes, new pattern | One closed line |
| View | Turn, zoom, cut | On the picture |
| Form of an object | Height, widest place, neck, wall | On the page of the object, with the drawing. One tap from the 3D picture |
| Take away | STEP, 3MF, STL, the design | Export, the last section of the list. Opens a full page, see [export.md](../plans/2027-01/01/skin-foam/export.md) |

Today's relief with its 30 controls would split into Surface, with pictures, and Fine tune.

## On the real page

Counted by [page-test.mjs](../plans/2027-01/01/skin-foam/source/page-test.mjs) on 1 January 2027, at 1280 × 800: 29 in reach at the start, 37 at most, with Highest place open. On a phone 27 and 35. Before, 76 were in reach at the start.

That is over the proposed limit of 25, because the top bar kept Front, Side, Top, both places of the controls and the two halves of 2D and 3D. The mock had them behind a menu. The panel itself keeps its limit. The sections Form and Highest place exist only for a flat piece.

Extras was removed on 1 January 2027. The owner found that Plain grey did not help. Stand it upright is under 2D into 3D.
