# Patterns for the cells, and frame against pieces

Opened 31 December 2026. [State](implementation.md)

Outcome: the outline stays, and one choice such as giraffe or crocodile changes how the cells are spread and their colours. Frame and pieces look different on the screen. The menu stays clear.

The page to try and choose is [Cell pattern concepts](https://claude.ai/artifact/L6gABz4w8YPiFTaFPdEYZ3), private to the owner. Its database holds the answers in `answers`: one entry for each pattern (`keep` or `drop`), `look` (`way1` or `way2`), `menu` (`a` or `b`) and `note`. The answers are under Decisions.

The sections up to Menu describe the choices as they were shown. What counts now is under Decisions.

## What a pattern is

A rule, not a picture. It says where the cells go, how small they are in each place, the bars, the roundness, the colours, and which cell gets which colour. It works on every outline and never changes the outline or the size. All mock-ups use today's engine: only the cell centres and colours are new.

Four ways of spreading cover all 17 mock-ups:

| Spread | Patterns |
| --- | --- |
| Free, with sizes that depend on the place | Giraffe, dragonfly wing, dry earth, pebbles, basalt, sea foam, stained glass, terrazzo, zebra |
| Rows | Crocodile, snake, fish scales, honeycomb |
| Along the edge, with large ones inside | Sea turtle |
| Around points | Leopard, ladybird, broken glass |

Colours follow the place (crocodile, fish), the role of a cell (leopard, ladybird, snake, turtle, zebra) or chance (giraffe, glass). This answers part of [smarter cell colours](../../28/colour-management/plan.md): a palette of up to six colours with a rule comes with each pattern.

The user can take cells and colours, only the cells, or only the colours. Concentration is the number of cells, so it needs no new control in the editor.

Left out after a try: leaf veins. The cells did not get long enough to look like veins.

## Frame and pieces

Cause: both looks use the same cut, and the editor also draws the part that is not in the file. The first colours differ, but after a frame colour is picked both pictures are the same.

| Way | What it does | Weak point |
| --- | --- | --- |
| 1. Show only what you get (recommended) | The missing part is empty, so the table shows through. A fourth choice, **Both**, is for pictures and inlays in two colours | One more button. Library designs with a frame colour must open as Both |
| 2. One colour changes sides | One material colour, in the bars for a frame and in the cells for pieces. The rest is white | Patterns with several colours don't fit |

Way 1 also follows the rule "what you see is what is saved". In the dark theme the table behind the drawing must stay light enough for a dark frame. Old links of pieces with a frame colour open as Both, so they look as before.

## Menu

Each section answers one question. Outline: which shape? Pattern: which skin, with its colours? Cells: how many, and fine tuning? Make: what do I cut?

| Menu | What changes | Weak point |
| --- | --- | --- |
| A. Inside Cells | A button **Pattern library** at the top of Cells. Colours stay in Make | A click in Cells changes colours that are further down |
| B. Its own section (recommended) | A section **Pattern** after Outline with the library, what to take from it and all colours. Make keeps only its buttons | An eighth shortcut. The mock-up at 390 pixels still has all in one row |

In both, a pattern greys out Evenness, Follow the outline and Smaller cells at, because it places the cells. "Place them freely" gives them back.

## Decisions

By the owner on 31 December 2026, unless it says otherwise.

| Question | Decision |
| --- | --- |
| What patterns change | Cells and colours, never the outline |
| Which patterns stay | Giraffe, sea turtle, crocodile, fish scales, dragonfly wing, dry earth, honeycomb, pebbles, basalt, sea foam, stained glass, broken glass, terrazzo |
| Which ones go | Zebra, ladybird, leopard, snake. The best patterns use real cell shapes and don't use cells as pixels |
| Frame and pieces | A clean surface without a shadow, that shows what you get. Only cells get colour, the frame stays in contrast to the background. Built as way 1, with **Both** |
| A new outline | Places new cells instead of only cutting the old ones |
| Library | Shapes, patterns and ready designs, without confusing people |
| Menu | A section of its own for patterns, and choosing apart from the classic controls. The place is open in [its own plan](../gallery-place/plan.md) |

By Claude, open to change: up to six colours in a palette, a frame colour that follows the light or dark theme until one is picked, and cell centres hidden when a pattern is put on.

## Next

1. The owner tests the GitHub copy and says if it can go on voronoi-editor.web.app.
2. The colours sit in Make until the place of the gallery is chosen.

## Exit checks

- [x] The owner has chosen, and the choices are written here.
- [x] A pattern leaves outline and size as they were.
- [x] Frame, pieces and both look different.
- [x] Old links of pieces with a frame colour open as Both.
- [ ] The owner has tested it.
