# Survey: Voronoi in 3D

Checked on 31 December 2026. Continued in [Skin and Foam](../../../2027-01/01/skin-foam/functions.md). Facts have a link. What is marked **own test** was measured with the mock-ups in this folder.

![Three ways](diagrams/three-ways.svg)

## What exists

| Tool | What it does | Controls | What it lacks |
| --- | --- | --- | --- |
| [Voronator](https://www.voronator.com/) | Upload a model, get it back with holes. Free, online today | Number of holes, wall in % of the size, angular or round | The model leaves your computer. The page says to wait a minute, so there is no live view. The wall is not in mm. No ready shapes |
| Make My Vase in MakerLab | Vases, also with a Voronoi look, by [MakerWorld](https://makerworld.com/) | Not seen, the site blocks automatic reading | Known only from search results, where makers name it for their Voronoi vases and lamps |
| [Cell Cycle](https://n-e-r-v-o-u-s.com/cellCycle/) by Nervous System | Rings with cells in the browser, sold as jewellery | Ring size, layers, twist, split and merge cells, edge style | Copyright 2009 to 2014, not for commercial use |
| [Surface Voronoizer](https://superhivemarket.com/products/the-surface-voronoizer) for Blender | Any mesh becomes a Voronoi shell | Thickness, scale | Needs Blender. Known from search results only |
| [Grasshopper with Voronoi 3D](https://parametrichouse.com/voronoi-multipipe/) | Cells in space, then pipes on their edges | A graph of building blocks | Needs Rhino, and learning |
| [nTop](https://print.grabcad.com/tutorials/how-to-create-complex-voronoi-lattices-in-ntopology-for-printing-in-fdm-dlp-and-powderbed) | Voronoi lattices in engineering parts | Very many | For professionals |

**The gap:** nothing found is free, live, in real mm, and keeps your model on your computer. Voronator is the nearest neighbour and shows that three controls are enough. This was a short search, not a full market study.

What people print, by what model sites offer: [pen holders](https://www.printables.com/model/734363-voronoi-pen-holder-organizer-vase-pencil-holder), [vase lights](https://www.printables.com/model/202774-voronoi-vase-light), [planters](https://www.printables.com/model/489328-voronoi-like-planter-vase-mode), [lamp shades](https://www.cgtrader.com/free-3d-print-models/house/accessories/voronoi-3d-printable-lampshade). Users of our editor have already made [lamps and a lantern](../../../../research/user-stories.md) from flat panels.

## Way 1: height

![Height profiles](diagrams/height-profiles.svg)

- Uses the cells of today's engine, with exact bar widths and all outlines, imported ones too.
- New are only the height rule, side walls, filling flat areas with triangles, and the STL file.
- Skyline, pebbles and raised frame are clear at first sight. Facets are attractive, but the steps between cells collect dirt and are sharp.
- The bowl changes the bar width a little where it is steep. Its bottom needs a closed disc to stand on.

## Way 2: skin

![Skin steps](diagrams/skin-steps.svg)

- Seeds are spread on the surface. A point belongs to the nearest seed in a straight line through space. This is quick and looks right on round shapes.
- **Limit:** where two surfaces are close, such as an ear or a thin wall, a cell can jump from one side to the other. The distance along the surface avoids that, and [published methods](https://arxiv.org/abs/2212.09029) exist, but they need more code. Ready shapes don't have the problem.
- Ready shapes are formulas, so walls, rims and a floor are always right. An STL file has to be checked for holes, size and thin parts first. That is the largest piece of work of all.
- Bumps need no holes and no supports, and hold water better. Few tools show them.

## Way 3: foam

![Foam steps](diagrams/foam-steps.svg)

- It works, and it gives four different things from the same seeds: open foam, cut bubbles, stones, and shapes made of whole bubbles.
- **Found in the test:** open foam that is cut by a box has loose ends that look broken. Bars along the cut close it. As coral, the loose ends look right.
- Whole cells that lie in a shape make figures without any cut. This needs many cells before a shape such as a heart can be recognised.
- Real soap bubbles are rounder than Voronoi cells. More evenness brings them closer.

## How to calculate it

| Method | Good | Weak |
| --- | --- | --- |
| **A. Exact cells, then solid modelling** | Sharp edges, small files | Joining hundreds of rods needs a library such as [Manifold](https://github.com/elalish/manifold), Apache 2.0 |
| **B. A field on a fine grid**, used in the mock-ups | One method for all 20 ideas. Closed by nature. Any shape and any look combine. About 150 lines | Edges are a little soft, and fine detail costs time and file size |

Recommendation: exact polygons for way 1, because the 2D engine already has them. Method B for ways 2 and 3.

### Own test

Node 22 on the owner's computer, one run each.

| | Coarse, 60 steps | Middle, 90 steps |
| --- | --- | --- |
| Most ideas | 0.1 to 0.3 s | 0.1 to 0.8 s |
| Slowest: cut bubbles, coral, heart of bubbles | 0.5, 0.4 and 1.7 s | 1.4, 1.1 and 5.2 s |
| Triangles | 16,000 to 111,000 | 37,000 to 257,000 |

- No mesh has an open edge. Some edges are shared by four triangles instead of two, up to 1,830 in the coral. Slicers may complain, so this must be solved before a file is offered.
- Exact cells by cutting a box: 100 cells in 20 ms, 1,000 cells in 274 ms. Their volumes add up to 100.000000 % of the box.
- Where the time goes, and how to make it quicker, is in [processing.md](processing.md).
- The heart is slow because its seeds fill a larger box. Not optimised.
- **Not tested:** a real print, a slicer, a real phone, Safari, and any imported STL. No file was saved.

### Libraries

The viewers are compared in [viewer.md](viewer.md).

| Library | For | Licence | Size sent |
| --- | --- | --- | --- |
| None: own drawing code, as in `page/view.js` | Turning and shading one object | Ours | about 2 kB |
| [three.js](https://threejs.org/) 0.188.0 | The same and much more | MIT | about 200 kB |
| [Manifold](https://github.com/elalish/manifold) 4.0.0 | Joining and cutting solids | Apache 2.0 | about 227 kB for its WebAssembly part |
| [voro3d](https://www.npmjs.com/package/voro3d) 0.0.7 | Exact cells in a box | That of Voro++, like BSD | Not needed, own cutting is quick enough |

The editor has no build step and no dependencies. Everything so far works without breaking that.

## Printing

![Printing](diagrams/printing.svg)

Rules of thumb from [printing guides](https://ultimaker.com/learn/design-for-fff-3d-printing-maximize-your-success/): about 45°, bridges of about 10 mm, walls of at least 0.8 mm. They vary with printer and material.

- Skin with small cells prints well, because its openings are short bridges. Large cells at the top of a ball need support.
- Open foam has flat rods in the middle, where supports are hard to remove. Resin or powder printers handle it better.
- **3MF or STL:** an STL has no unit. 3MF has mm, and [Voronator](https://www.voronator.com/) recommends it too. Offer 3MF first and STL beside it.

## Where it lives

![Where it lives](diagrams/where-it-lives.svg)

| | A. More sections | B. A page beside it | C. A new address |
| --- | --- | --- | --- |
| Menu | Grows by three sections, much of it greyed out | Two short menus | Two short menus |
| Quick start of the 2D editor | Only if 3D loads later | Not touched | Not touched |
| Google | One page for two searches | Own page and title, same known site | Starts from zero |
| Care | One page, more complex | One repository, one upload | Two uploads, and the engine twice or as a package |
| Name | Voronoi editor | Voronoi editor, 3D | Free to choose |

**The owner chose B.** I first wanted Height as a section of the 2D editor, because people would look for thickness there. The owner's idea is better: Height lives in the 3D page, and a teaser in 2D leads to it. People still find it, the 2D editor needs no 3D view, and there is only one place that turns.

C can still come later: a page under `/3d/` can move to its own address, with a redirect.
