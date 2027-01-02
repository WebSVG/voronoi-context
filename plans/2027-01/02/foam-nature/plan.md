# Foam between two plates, and 3D Voronoi in nature

Opened 2 January 2027. Research asked for by the owner, then an experiment from it: foam styles on the GitHub copy. Firebase is unchanged.

Outcome: what real and simulated foam does as the gap between two plates grows, what that suggests for the way from two nets to foam, and a checked list of 3D Voronoi in nature.

The page is private to the owner: [From two nets to foam](https://claude.ai/artifact/81cXsU1hiriqi6TcjPwGW5). Its source is in [page/](page/). `node page/build.mjs` puts it together in `.cache/foam-nature`. The numbers and sources are in [results.md](results.md).

## What we propose

| Topic | Proposal | State |
| --- | --- | --- |
| From two nets to foam | Keep the jump. Real foam also adds whole layers, and the first whole bubble comes with the third layer. This supports the rule of the owner from the same day | Supports a decision |
| Two layers with a shifted back net | Skip it. Nature does it, but it is close to the half-deep foam that did not convince the owner | Proposed |
| Settled seeds | Inner seeds move until the cells are evenly large, the net outside stays. Foam then from about 1.6 cell widths. Hardly visible on the vase | Only where a style needs it |
| Dry to wet | One slider for bar width and rounding together. Dry makes the big difference on the vase | Used in the styles |
| Large and small cells | Weighted Voronoi, also with flat walls. Later | Idea |
| Foam styles from nature | A small preselection in foam, each close to the shape and style of the real thing | Asked for by the owner, 2 January 2027. Built as a trial, see below |

The owner finds Voronoi in nature very inspiring and wants a preselection that people can pick. Experiments go on the GitHub copy.

## The styles

Under Surface, for every object with cells around it and for the foam ball: **Foam from nature, a trial**. One tap sets cells, bars, depth and colours on the person's own object. The sizes follow from the object, so that whole cells fit and the foam rule holds. Where no whole cell fits, the page says so and changes nothing. The same four are ready designs, each on a shape that suits it.

| Style | In nature | What makes it look so |
| --- | --- | --- |
| Soap foam | Dry soap foam | Largest cells, uneven, thinnest bars, hardly rounded |
| Lava foam | Reticulite, the closest of all: only edges are left there too | Small even cells, thin bars |
| Plant pith | The middle of an elder stem | Even cells, thicker rounded bars |
| Milk foam | Wet foam | Thick bars, round windows |

Foam now also looks cut at its flat ends: the upper rim, and the lower one of an object without a floor, have windows. Before, a closed ring covered the cells. This holds for all foam, not only for the styles.

Our exact foam can't come close to these yet:

- **Pomegranate and fat:** there the cells are full bodies pressed together, and their sizes differ much. This needs filled cells and weighted Voronoi.
- **Bones, sponges, bread and pumice:** rods, plates and holes that no Voronoi makes. Milk foam is only a similar look.
- **Honeycomb:** two layers without a whole cell, so it isn't foam by the rule of the owner. Patterns and Two nets have it.
- **Metal grains:** cells without any space between them, so only their outside would show.
- **Apple, sea urchin, skin, basalt, dragonfly, giraffe, turtle:** a sponge with little air, a surface, or flat Voronoi, which Patterns have in part.

Settled seeds are left out, because they hardly showed on the vase and need a new number in the engine. Evenness does part of it.

The list of objects from the same message belongs to the thread on objects and interiors.
