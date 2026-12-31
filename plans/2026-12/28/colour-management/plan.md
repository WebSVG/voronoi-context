# Smarter cell colours

Opened 28 December 2026. [State](implementation.md)

Outcome: a pattern gets several colours that look chosen, in a few clicks and without picking them cell by cell.

## Today

- One colour for all cells, or "Randomize colours", and one frame colour. [Two colours, cells and frame](../../27/dark-theme-and-colours/plan.md) is a decision of the owner and stays the simple start.
- The random set takes its hues by itself. The user can only ask for the next set.
- The SVG writes a fill for each piece, so the export is ready for any colour rule. The links carry today's colours.
- DXF has no colours for cells.

First example: the [butterfly on the owner's website](https://homesmartmesh.github.io/projects/voronoi/), which should have orange upper and yellow lower wings.

## Direction

Picking a colour for each single cell is tedious, so it is not the way in. Better are rules: the user picks a few colours, and a rule spreads them over the cells. A rule also survives New pattern and another number of cells, which colours on single cells do not.

## Options

Ideas to think about, not decided. They can be combined.

| Option | What the user does | Good for | Weak point |
| --- | --- | --- | --- |
| 1. Own palette | Picks two to five colours, or a ready set. Random then uses only these | A matching look, stained glass | No control over where a colour goes |
| 2. Blend | Picks two colours and a direction: left, top, centre or edge, as for the density | Calm transitions | Only soft changes |
| 3. By cell size | Picks a colour for small and one for large cells | Shows the density | Little effect when cells are alike |
| 4. By part of the outline | Gives each part of an imported SVG its colour, or keeps the colours of that file | The butterfly, logos | Only for outlines with several parts |
| 5. From a picture | Drops a picture. Each cell takes the colour below its centre | Mosaics | The picture itself doesn't fit in a link |
| 6. Brush | Paints over cells with one colour | Last corrections | Tedious as the main way, and lost with a new pattern |

Option 4 is there since 31 December 2026 for ready designs, see [the butterfly](../../31/butterfly-colours/plan.md). There is no way yet to set it for an imported SVG.

Recommended to look at first: 1, because it improves the button that exists, and 4, because it gives the butterfly its two colours. 6 only later, if at all.

## Links

Rules are short. In the butterfly's link of 7558 characters, a palette of five colours needs about 80 more, a blend about 70 and a colour for each of its 7 parts about 110. All of these fit without compression. A colour for each cell (options 5 and 6) can need thousands, so those depend on [shorter or stored links](../links-and-storage/plan.md).

## Decisions

| Decision | State |
| --- | --- |
| Picking the colour of each single cell is not the main way | Closed, by the owner on 28 December 2026 |
| Which rules, and how they look in the panel | Open. The owner wants to think about it |

## Next

1. The owner thinks about the options, or adds others.
2. Then mock-ups of the chosen ones on real patterns, before any code.

Paths in `../voronoi`: `app/design.js` (`FIRST`, `check`, `colour`), `app/sections.js` (section Make), `app/guide.html`.

## Exit checks

- [ ] The butterfly gets orange and yellow wings in a few clicks.
- [ ] The drawing, the SVG and an opened link show the same colours.
- [ ] Old designs and links look as before.
- [ ] One colour stays as easy as today.
