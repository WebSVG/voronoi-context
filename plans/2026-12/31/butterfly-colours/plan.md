# Ready designs in more colours: the butterfly, then others

Opened 31 December 2026. [State](implementation.md)

Outcome: the ready butterfly has orange wings above and yellow ones below, as on the owner's website, in the drawing, the files, links and 3D.

## Decisions

| Question | Decision |
| --- | --- |
| Upper and lower wings in different colours, orange and yellow | Closed, by the owner on 31 December 2026 |
| Which orange and yellow | `#f08a3c` and `#ffc83d`. They come from the first butterfly on the website, commit `bdb4b81` of `homesmartmesh.github.io`. In between, the website had an all-orange one, because the editor had only one colour when that was made |
| How | A design can have one colour number for each part of its outline: `parts` in `app/design.js`. By Claude. It is option 4 of [smarter cell colours](../../28/colour-management/plan.md), and stays short in links |
| The body | Orange, as before. On the website it was a plain light shape without cells. By Claude, open to change |
| Old links to these designs | Keep the colour they were made with |
| The butterfly on the owner's website | Closed, wished by the owner on 31 December 2026: it has the two colours too |
| Colours for a few more designs, only where they clearly help | Closed, by the owner on 31 December 2026, with the dragonfly as example |
| Which ones and which colours | By Claude, open to change: dragonfly and owl in both versions, sea turtle, fish, stag, sunflower, tree, eye. See [the animals](colours-animals.png) and [the others](colours-others.png), before and after |
| Designs whose outline is one piece | `areas` in `app/design.js`: ellipses and polygons, as fractions of the size. By Claude |

## Next

The owner tests the GitHub copy and says if it can go on voronoi-editor.web.app.

## Exit checks

- [x] Orange above and yellow below in the drawing, the small picture, the SVG, links, saved designs and 3D.
- [x] The colours stay with another number of cells or another size.
- [ ] The owner has tested it.
- [ ] Online on voronoi-editor.web.app, after the owner's OK.
