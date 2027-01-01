# Functions: what others offer, and what we offer

Checked on 1 January 2027. It continues the [survey of 31 December](../../../2026-12/31/going-3d/survey.md).

## Our base, and libraries

| Part | Today | Newest version found | Verdict |
| --- | --- | --- | --- |
| Viewer | three.js 0.187.0 | 0.188.0, MIT | Keep. Update when there is a reason |
| Calculation | Own Rust, 131 kB WebAssembly | | Keep, add roll and grid |
| Exact solids, cutting | none | [manifold-3d](https://www.npmjs.com/package/manifold-3d) 4.0.0, Apache-2.0 | Good, but our shapes are made closed from the start, so nothing has to be cut |
| CAD kernel | none | [opencascade.js](https://www.npmjs.com/package/opencascade.js) 1.1.1 from 2020, LGPL, 66 MB. [replicad](https://www.npmjs.com/package/replicad) 1.2.2, MIT | No. Made for STEP parts, not for thousands of soft cells |
| Solids in JavaScript | none | [@jscad/modeling](https://www.npmjs.com/package/@jscad/modeling) 2.13.0, MIT | No need |
| Surface from a field, in Rust | none | [fast-surface-nets](https://crates.io/crates/fast-surface-nets) 0.2.1, [fidget](https://crates.io/crates/fidget) 0.6.0 | Own code instead. It keeps the surface closed where two pieces touch |
| Cells in space | none | [voro3d](https://www.npmjs.com/package/voro3d) 0.0.7 | No need, the grid asks only for the nearest centres |
| 3MF file | none | [fflate](https://www.npmjs.com/package/fflate) 0.8.4, MIT | The one candidate, when 3MF is built |
| Fewer triangles | none | [meshoptimizer](https://www.npmjs.com/package/meshoptimizer) 1.3.0, MIT | Later, if files are too large |

## Other programs

| Program | Functions | Settings | For us |
| --- | --- | --- | --- |
| [PTC Creo](https://support.ptc.com/help/creo/creo_pma/r9.0/usascii/part_modeling/part_modeling/To_Create_Stochastic_Lattice.html) | Random lattice, Voronoi or Delaunay, on the surface, inside, or both | Cell size or number, more even cells, shortest and longest beam | Nearest to Skin and Foam. A choice of three there, a slider here |
| nTop: [surface](https://docs.ntop.com/Product-Documentation/ntop/block-documentation/blocks/lattices/stochastic/voronoi-surface-lattice.md), [volume](https://docs.ntop.com/Product-Documentation/ntop/block-documentation/blocks/lattices/stochastic/voronoi-volume-lattice.md), [shell and lattice](https://docs.ntop.com/Product-Documentation/ntop/block-documentation/blocks/lightweighting/shelling/shell-and-voronoi-lattice.md), [engraving](https://docs.ntop.com/Product-Documentation/ntop/block-documentation/blocks/architected-materials/texturing/voronoi-deboss.md) | One block for each | Centres, spacing, thickness, blend, seed, evening steps | All our functions, spread over blocks. Blend is our Roundness |
| [Autodesk Fusion](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-CREATE-VOLUMETRIC-LATTICE.htm) | Regular lattices in a body, in a paid extension. No Voronoi listed. [Add-in](https://github.com/hanskellner/Fusion360Voronoi) for flat sketches | Cell, size, solidity even or as a gradient, blend | Solidity is one number for how much material there is |
| [Onshape](https://forum.onshape.com/discussion/28597/new-featurescript-voronoi-face-lattice) | Voronoi on a face, by the community | | Only faces |
| [Altair Inspire](https://help.altair.com/inspire/en_us/topics/implicit/implicit_stochastic_lattice_c.htm) | Random lattice in a body | | For engineers |
| [Meshmixer](https://www.instructables.com/Make-Voronoi-Pattern-with-Autodesk-Meshmixer) | Pattern from the mesh, outside or also inside | Spacing, size. Cell size by reducing the mesh first | Same two functions, by a detour |
| [Blender add-on](https://superhivemarket.com/products/the-surface-voronoizer), [Grasshopper](https://discourse.mcneel.com/t/surface-morphing-multipipe-voronoi-to-wave-surface/221279) | Voronoi on a surface | | A flat pattern bent over a surface distorts at the edges there. Rolling with equal angles avoids it |
| [Voronator](https://www.voronator.com/) | Upload a model, get it with holes. With ads | Holes, wall, round or angular | Nearest free web tool |
| Tinkercad, FreeCAD | Nothing found in a short search | | |

## What we expose, and what we don't

| Part | At first | One level deeper | Never |
| --- | --- | --- | --- |
| Start | Ready designs | | |
| Object | Its name | Nine objects, later an own STL | Editing the object |
| Surface | Its name | Open net, pebbles, raised bars, hollows | |
| Depth | Slider, Skin to Foam | Inside: rods, closed bubbles, loose stones. Appears only with depth | Wall thickness in cells |
| Cells | Number | Evenness, smaller below or above, new pattern | Coordinates, seed number |
| Bars | Width in mm | Roundness | Beam lengths |
| Colours | Its name | Palette, by cell or by height | |
| Hidden | | | Grid step, mesh refinement, sides of a beam, blend radius. We choose them |
