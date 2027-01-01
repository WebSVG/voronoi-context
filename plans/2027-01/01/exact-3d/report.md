# Report: exact shapes in 3D

1 January 2027. Everything marked "tried" ran on the owner's laptop. [Plan and decisions](plan.md)

## The bumps

The formula of the vase has sharp edges. The grid method (surface nets) measures the distance at fixed points and lays a surface between them. An edge that runs across the grid is cut off in steps.

![Grid and solved corner](diagrams/grid-edge.svg)

Tried on the vase with 150 cells. Distance from the surface to the formula:

| Method | Share over 0.05 mm | 99 % are within | Largest | Triangles | Volume |
| --- | --- | --- | --- | --- | --- |
| Grid 1.7 mm | 88.9 % | 0.758 mm | 1.26 mm | 31,268 | 20.59 cm³ |
| Grid 0.85 mm, as in the owner's picture | 42.4 % | 0.284 mm | 0.56 mm | 136,408 | 27.86 cm³ |
| Grid 0.425 mm | 13.3 % | 0.135 mm | 0.38 mm | 558,076 | 29.34 cm³ |
| Grid 0.2125 mm | 1.9 % | 0.060 mm | 0.17 mm | 2,265,444 | 29.74 cm³ |
| 0.85 mm, points moved onto the formula | 26.6 % | | | 136,408 | |
| **0.85 mm, edges solved** | **0.2 %** | 0.025 mm | 0.16 mm | 136,408 | 29.78 cm³ |

- The grid of 0.85 mm also takes away about 7 % of the material.
- Solving the edges is known as [dual contouring](https://www.cs.rice.edu/~jwarren/papers/dualcontour.pdf), Ju and others, 2002. It uses the directions of the formula at the surface to find where two sides meet.
- On bars twisted around each other it is weaker: 46.7 % becomes 9.1 %.
- So [test.md](../skin-foam/test.md) is right that a finer grid doesn't remove the bumps. Solving the edges nearly does, but the result is still triangles.

## STEP, the vector format for 3D

![SVG and STEP](diagrams/vector-3d.svg)

CAD calls it boundary representation. Faces are planes, cylinders or splines, and neighbours share their edges.

**Limit:** the curve of a bar that bends around a vase has no simple formula in any CAD program. It is stored as a smooth spline, as Bézier curves do in SVG.

Tried, with a small writer of our own and no library. Writing took under a second each. In every solid each edge belongs to exactly two faces.

| Solid | Cells | Faces | Size | Volume by OpenCascade | Our formula |
| --- | --- | --- | --- | --- | --- |
| 2D design with thickness | 60 | 927 | 1.4 MB | 12083.3814 mm³ | 12083.3814 |
| Skin on a vase | 150 | 2,685 | 7.9 MB | 31487.8979 | 31487.5479 |
| Double net on a vase, 12 mm deep | 110, 236 windows | 3,921 | 12.0 MB | 61253.31 | none |
| Open foam in a block of 60 mm | 50, 257 windows | 4,172 | 6.7 MB | 38586.6449 | 38586.6448 |

OpenCascade 8.0.1 reads each as one valid solid. PrusaSlicer 2.9.8 opens all four as one closed part, in 9 to 57 seconds for the three it was timed on. The double net as STL at 0.01 mm would be 74 MB.

### Why it works: nothing is cut

![Built around the holes](diagrams/no-cutting.svg)

Joining many rods is where CAD breaks. Tried with OpenCascade: 20 rods in 4 seconds, 30 rods failed, 100 did not finish in 100 seconds. A foam has about a thousand. Manifold joins all 978 as triangles in 6 to 44 seconds, depending on how round they are.

We know each cell, so we build around the holes. A skin has openings. In a double net each bar gets a window from one opening to the next. In a foam each cell is a hollow with a window in every side. Neighbours share corners and edges, as in 2D.

Rods with a ball at each joint don't close well: a ball of 1.2, 1.5 or 2 times the bar closes 0, 16 or 26 % of the joints.

**Open:** foam in a curved shape. The outer cells are cut by a curved surface. On a ball the cuts are circles, so it should work. On a vase they are not.

## Who reads which file

| Format | Keeps | Read by |
| --- | --- | --- |
| STEP | Exact faces | [Fusion](https://help.autodesk.com/cloudhelp/ENU/Fusion-Designs/files/TPD-SUPPORTED-FILE-FORMATS.htm), [Shapr3D](https://support.shapr3d.com/hc/en-us/articles/7874523890076) and CAD in general. PrusaSlicer (tried), [OrcaSlicer](https://github.com/OrcaSlicer/OrcaSlicer/wiki/import_export), [Bambu Studio](https://wiki.bambulab.com/en/software/bambu-studio/step). [Cura only with a plugin](https://nozzlefox.com/guides/open-step-file-in-slicer), a secondary source |
| 3MF, plain | Triangles in mm | Practically every slicer |
| STL | Triangles without a unit | Everything |
| 3MF with bars | Lines with a thickness | nTop, Netfabb, Magics, SolidWorks, Creo and others, by the makers' own statements in the [3MF table](https://3mf.io/compatibility-matrix/). No home slicer |
| 3MF with formulas | The calculation | [Version 1.0](https://github.com/3MFConsortium/spec_volumetric/releases/tag/1.0.0) of November 2025. A few industry programs for this family |

- **3MF with bars is a trap.** Tried: 978 bars take only 12 kB, but PrusaSlicer refuses the file. With triangles added it shows only those, without a warning.
- Slicers turn STEP into triangles when they open it. For printing it is no sharper than a fine STL. Its value is in CAD.
- The Bambu and nTop pages could not be opened directly. What is said about them comes from search results.

## Libraries

| Library | What it is | For us |
| --- | --- | --- |
| [OpenCascade as occt-wasm](https://github.com/andymai/occt-wasm) | The large free CAD kernel, LGPL. 21.7 MB, 6.9 MB compressed | Tests only, too heavy for the page |
| [truck](https://github.com/ricosjp/truck) | CAD kernel in Rust with STEP, Apache 2.0 | Would fit our core. Not needed as long as we don't cut |
| [Fornjot](https://github.com/hannobraun/fornjot) | CAD kernel in Rust | Given up in June 2026 |
| [Manifold](https://github.com/elalish/manifold) | Joins and cuts triangle solids, Apache 2.0 | Candidate for own models |
| [fidget](https://github.com/mkeeter/fidget) | Shapes as one formula, in Rust, MPL 2.0, experimental | Only for B or C |
| [nTop](https://support.ntop.com/hc/en-us/articles/360048249514-What-file-types-can-nTop-import-and-export) | Professional program for shapes as formulas | Shows that it works. Even there lattices usually leave as triangles |

## Imported models

A [survey of the research](https://arxiv.org/abs/2209.00841) calls smoothing an ill-posed problem: small details and noise are hard to tell apart.

Tried with wanted bumps of 0.3 mm height on a noisy surface. Smoothing took the noise from 0.06 to 0.012 mm. Of the bumps this was left:

| Width of the bump | 0.6 mm | 1.2 mm | 2.4 mm | 4.8 mm |
| --- | --- | --- | --- | --- |
| Height left | 34 % | 40 % | 75 % | 93 % |

Only size separates the two, and a wanted bump can be as small as a fault. So:

1. Never smooth on our own. Where there is no pattern, the model keeps its triangles.
2. Repair only what is broken for sure, such as open holes and double points, and say so.
3. Reduce triangles only within a stated limit, such as 0.01 mm.
4. Smooth only when asked, and show the changed places first.

The grid trial broke rule 1: it laid the imported model on the grid too, which blurs it. Cutting exact openings into the original triangles with Manifold is the better way, **not tried**.

Turning such a model into formulas is no way out. Autodesk advises fewer than 10,000 triangles for it in Fusion.

## First views that were corrected

| First view | Result |
| --- | --- |
| STEP keeps curves exact | Confirmed, with the limit on bent bars |
| 3MF with bars could carry a foam | Correct on paper, useless for home printing |
| Keep formulas until the export | Confirmed, for foam in a block too |
| Leave imported models untouched | Confirmed. The trial didn't do it |

## Not tested

A print. Opening a file in Fusion, FreeCAD or Onshape. Foam cut by a curved surface. Cutting an own model. How large a STEP file may get.
