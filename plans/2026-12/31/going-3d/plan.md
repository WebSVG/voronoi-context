# Going 3D

Opened 31 December 2026. [State](implementation.md), [survey](survey.md), [which 3D viewer](viewer.md), [heavy calculation](processing.md)

Outcome of this plan: the owner knows which 3D ideas are worth building, where they live and what comes first. The first choices are made, see [Decisions](#decisions). **The owner said to start building on 31 December 2026, on the GitHub copy.**

The page to turn, try and choose is [Voronoi in 3D](https://claude.ai/artifact/DLHELTAAe8Kts4v53vDXQ5), private to the owner. Its database holds the answers in `answers`: one entry for each idea (`keep` or `drop`), `place` (`a`, `b`, `c`), `first` (`height`, `skin`, `foam`, `wait`) and `note`. Copy them here when the owner has chosen.

![Three ways](diagrams/three-ways.svg)

## Limits from the owner

- Not a 3D CAD tool. A few high-level controls make the shape.
- Nobody ever moves single points by their coordinates.
- Brainstorm first, commit to nothing.

## One recipe for everything

![One recipe](diagrams/one-recipe.svg)

This keeps it from turning into CAD: there is no object to edit, only settings to choose. **Rule proposed:** at most three sliders are open at first for each idea, the rest is under More.

## The 20 ideas

| Way | Ideas |
| --- | --- |
| 1. Height | ![](page/pic/skyline.jpg) Skyline, pebbles, facets, raised frame, bowl, height from a picture |
| 2. Skin | ![](page/pic/lamp.jpg) Lamp shade, net vase, bumpy vase, ball, bracelet, your model open or engraved, shell in pieces |
| 3. Foam | ![](page/pic/foam.jpg) Open foam, cut bubbles, loose stones, heart of bubbles, your model in foam, coral |

All pictures are in [page/pic](page/pic/), one for each idea.

My favourites: raised frame and skyline from way 1, lamp shade and bumpy vase from way 2, open foam and loose stones from way 3.

## Where it lives

Chosen by the owner: **B, a 3D page beside the editor** at `/3d/`, with a switch 2D and 3D at the top. The whole 3D page is a 3D view, and Height lives there too, not in the 2D editor. The 2D editor gets one section, Go 3D, that shows a few looks. A click switches to 3D and takes the design along.

![What comes along](diagrams/switch.svg)

- **Height** takes everything: the same outline, cells, bars and colours. Skin and foam have no outline, so they take only the style.
  Since 1 January 2027 this is no longer true for objects such as a vase: the same cells can be rolled around them, see [Skin and Foam](../../../2027-01/01/skin-foam/plan.md).
- The cells of a height can be changed in 3D as well. The outline is changed in 2D, one click away.
- First built as a copy. Now 2D and 3D are one design, see [how the parts combine](../ready-3d/plan.md#how-the-parts-combine).
- Both pages have the same address, so the design can be handed over in the browser, without a server.

| 2D editor with the teaser | The same design in 3D |
| --- | --- |
| ![2D editor](diagrams/screen-2d.svg) | ![Height in 3D](diagrams/screen-height.svg) |

With Skin chosen:

![3D page](diagrams/screen-3d.svg)

![On a phone](diagrams/screen-phone.svg)

## Order of work

![Order](diagrams/order.svg)

Recommended start: the 3D page with Height. It uses the exact engine, needs no heavy calculation, and brings the viewer and the STL file that the later steps need. Before it comes a small trial of the viewer, see [To test before it is final](viewer.md#to-test-before-it-is-final). The sizes of the work are guesses.

## Decisions

| Decision | State |
| --- | --- |
| Names: Height, Skin, Foam | Decided by the owner, 31 December 2026 |
| Place | Decided: B, a 3D page beside the editor |
| Height in the 3D page, with a teaser in 2D | Asked by the owner, agreed by Claude. To be confirmed on the new pictures |
| Ideas for Height | All six stay: skyline, pebbles, facets, raised frame, bowl, picture |
| Ideas for Skin and Foam | Open, on the page |
| Turning only at first, freer movement perhaps later as an option | Changed after the owner's test: the option **Move freely** showed no effect, so there are now visible Turn, Move and zoom buttons |
| A slider that lifts all cells off the plate | Decided by the owner after trying it: it stays |
| A visible 3D link in 2D, beside the user guide | Decided by the owner, built |
| Always show progress when it takes time | Decided |
| Viewer: three.js behind our own layer | Decided by the owner. Reasons in [viewer.md](viewer.md) |
| Rust, delivered as WebAssembly only | Decided. The app never depends on a server. Reasons in [processing.md](processing.md) |
| One WebAssembly version for everyone, in one background worker. No switch to native Rust on the page, no more work on variants or acceleration until someone feels the need. Native Rust stays for Claude's own tests | Decided by the owner. Replaces the native debug version that could be used at any time. The owner felt the need for the pictures of the shapes, so these have up to three workers of their own, [measured first](speed.md#pictures-for-choosing-a-shape) |
| 2D and 3D share one top bar. Only Move, Add and Remove go in 3D | Decided by the owner, built |
| Ready designs in 3D | Asked by the owner, [plan of its own](../ready-3d/plan.md) |
| Build the 3D page directly on the GitHub copy. It is a page of its own, so the editor is not disturbed | Decided |
| What comes first | Height with the viewer, chosen by Claude: smallest step, and Skin and Foam need the same base |
| All 3D processing in Rust, 2D stays as it is without WebAssembly. More speed only where a measurement on a slowed-down computer shows the need | Decided by the owner. Numbers in [speed.md](speed.md) |
| Native Rust runs in Windows on omni. WSL is for possible Linux work later | Decided by the owner, who turned Smart App Control off for it |
| Exact polygons for way 1, a field on a grid for ways 2 and 3 | Replaced on 1 January 2027: exact rolling for turned objects, the grid for the rest, see the [test](../../../2027-01/01/skin-foam/test.md) |
| 3MF first, STL beside it | Proposed |

## Paths in `../voronoi`

The page is in `3d/`, the Rust core in `core/`. Both are described in [3d/README.md](https://github.com/WebSVG/voronoi/blob/next/3d/README.md).

Step 1 is on the GitHub copy with raised frame, skyline, pebbles and facets. Still to do in it: bowl and height from a picture, 3MF with colours, the teaser in `app/sections.js`, sitemap and guide. The page has `noindex` until then.

## Exit checks

- [x] Height is on the GitHub copy, and every design of the library gives a closed solid.
- [ ] The owner tried it, also on the phone.
- [ ] An STL was opened in a slicer and printed.
- [ ] The owner has chosen, and the choices are written here. Still missing: ideas for Skin and Foam.
- [ ] Each chosen step has a plan of its own, or this one ends with "not now".
