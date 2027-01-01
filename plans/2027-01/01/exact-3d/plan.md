# Exact shapes in 3D

Opened 1 January 2027. [State](implementation.md), [report with numbers and sources](report.md), [imports, parameters and licence](imports.md)

Outcome of this plan: we know how 3D shapes stay formulas up to the export, as in 2D, and the owner has chosen the way. **No editor code yet.**

The second page is [Exact foam, imports and parameters](https://claude.ai/artifact/Kkmrj3gAsvugjVZE2yckyb). The first page is [Exact shapes in 3D](https://claude.ai/artifact/KYPZfUSHs1GXaGvinEr6gA), private. Its source is in [page/](page/).

It is a plan of its own because the answer counts for every 3D shape, not only for [Skin and Foam](../skin-foam/plan.md). The menu, the objects with sliders and the cutting plane stay there.

## Answers to the owner's questions

| Question | Answer |
| --- | --- |
| Are the bumps a display fault, or too few points? | Neither alone. They are in the shape, because the grid cuts off sharp edges. They would be printed |
| Is it the wrong direction? | For our own shapes, yes. Only the grid is wrong, not 3D |
| Is there a vector format for 3D, like SVG or DXF? | Yes, STEP. A solid is a closed skin of faces, and each face is a formula |
| Are there libraries? | Yes, OpenCascade above all. We need it for checks, not for building |
| Can foam be exact too? | Yes. Tried in a block, in a ball and in the wall of a vase |
| Does the curve stay exact in the export? | In STEP. Lines, planes, circles and cylinders are exact. Bars bent around a vase are smooth splines. STL and 3MF are always triangles, made from the exact shape |
| On an imported model, what is a fault and what is wanted? | It can't be known from the shape. So we never smooth unasked |

![From recipe to export](diagrams/way.svg)

## The three ways

| Way | Own shapes | Foam | Price |
| --- | --- | --- | --- |
| **A Exact first**, recommended | Solved, with STEP | Solved, after one more trial in a ball and a vase | Foam comes later. Tried since, and it works. Its bars have flat sides instead of round ones |
| B Exact skin, repaired grid for foam | Solved, with STEP | Grid with solved edges, in any shape, round rods | Foam is triangles, large, without STEP |
| C Repaired grid for everything | Grid with solved edges | The same | No visible bumps, but no formulas and no STEP |

## Decisions

| Decision | State |
| --- | --- |
| Vector up to the export, no limit of resolution | Guiding principle of the owner, 1 January 2027 |
| Way A, B or C | **A, Exact first.** Decided by the owner, 1 January 2027 |
| Imported objects | Second priority. Importing STEP is encouraged. Owner, 1 January 2027 |
| Our own range of objects with sliders grows over time, even to screws | Owner, 1 January 2027 |
| Cloudflare R2 as storage for that range | Only if GitHub gets too heavy. Owner, 1 January 2027 |
| Depth stays one slider from Skin to Foam | Proposed. Only the calculation changes |
| Double net gets a gap of its own in mm | Proposed. Today's rule leaves 0.3 mm on the vase |
| STEP as a second export | Proposed, part of A and B |
| 3MF with bars or with formulas | Proposed: no. Home slicers don't read them |
| Own models keep their triangles. Our openings are cut into them at the export | Proposed. Tried on one model |
| A rescue path: turn simple models into formulas, the user sees the difference and says yes or no | Wish of the owner, 1 January 2027. Tried on simple objects |
| Its slider is the allowed difference in mm, not a polynomial order | Proposed |
| Our objects are recipes: a small text file with parameters, carried inside every export | Proposed |
| Exchange with others through OpenSCAD files: export first, import later | Proposed |
| Licence of our packed objects: CC0. Code stays MIT. Objects of others keep theirs | Proposed, **open, owner** |
| Smooth an own model only when asked, and show the changed places first | Proposed |

## Exit checks

1. [x] The owner has chosen A, B or C, and the plan Skin and Foam follows it.
2. [x] A trial of foam in a ball and in a vase gives one closed solid.
3. [ ] The owner has decided the licence of our objects.
4. [ ] Before STEP goes online: a file opened in a CAD program, with the right size in mm.
