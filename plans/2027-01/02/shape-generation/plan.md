# Objects, seeds and interiors

Opened 2 January 2027. [State](implementation.md), [numbers and sources](results.md)

Outcome: a shared view with the owner on three things, before any editor code changes: what is generated inside a wall or a body, which objects the editor offers with a generator of their own, and where the seeds go for each use.

The report is [Objects, seeds and interiors](https://claude.ai/artifact/LKmsmbVB9j97szeA7zj8B7), private to the owner. Its source is in [page/](page/). `node page/build.mjs` puts it together in `.cache/shape-generation`.

Coral, triangles, bones and whole generated objects are not here. The owner moved them to a survey of their own on 2 January 2027.

## What we propose

| Topic | Proposal | State |
| --- | --- | --- |
| Foam in a wall | Auto gives one net, then two nets. Foam only where whole bubbles fit | **Yes, owner, 2 January 2027:** "foam only when a cell appear in depth". Claude reads this for Foam chosen by hand too. Built, see [state](implementation.md) |
| Foam in general | For bodies filled all the way: ball, later star and heart | Open, follows from the first |
| First category of objects | Light: table shade, hanging ball, LED tea light, night light cover. The other option is Desk: pen holder and box | **In any order, owner.** Goes on in [Objects and their seeds](../object-list/plan.md) |
| Useful parts | Offer grilles, shelves, lids and trays. No load-bearing bridges made of Voronoi | **Yes, owner:** "forget load, we're more in artistic areas" |
| Seeds | Each object starts with its own placement. A control "Easy to print" goes from wild to a honeycomb with steep roofs and counts risky openings | Open |
| Root shapes | A side line and an outline make ball, box, star, cup and plate. First more side lines around a circle, then other outlines | Open |
| List of objects | First version in [data/objects.json](data/objects.json): 30 popular things with public downloads, and 17 objects of ours with sliders, inside and seeds | Draft |

## Paths in the code

- `core/src/foam/`: from which depth Auto chooses foam.
- `3d/ready.js`: the Foam lamp, `3d/main.js`: what the page says about the depth.

## Exit checks

- [x] The owner has answered the three open questions.
- [ ] The owner has tried the foam rule on the GitHub copy.
