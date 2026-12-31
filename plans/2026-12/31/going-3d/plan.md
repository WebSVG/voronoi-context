# Going 3D

Opened 31 December 2026. [State](implementation.md), [survey](survey.md)

Outcome of this plan: the owner knows which 3D ideas are worth building, where they live and what comes first. **Nothing is built or decided yet.**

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

Recommended: **B, a 3D page beside the editor** at `/3d/`, with a switch 2D and 3D at the top. Way 1 stays in the 2D editor as one section, Height, that is off at first. The reasons are in the [survey](survey.md#where-it-lives).

| 3D page | 2D editor with a height |
| --- | --- |
| ![3D page](diagrams/screen-3d.svg) | ![2D editor](diagrams/screen-2d.svg) |

![On a phone](diagrams/screen-phone.svg)

## Order of work

![Order](diagrams/order.svg)

Recommended start: height. It is small, uses the exact engine, and brings the STL file and the turning view that the later steps need. The sizes of the work are guesses.

## Decisions

| Decision | State |
| --- | --- |
| Which ideas stay | Open, on the page |
| Place: A, B or C | Open, on the page |
| What comes first, or not now | Open, on the page |
| Exact polygons for way 1, a field on a grid for ways 2 and 3 | Proposed, technical |
| 3MF first, STL beside it | Proposed |

## Paths in `../voronoi`, if it goes on

Step 1: a new file in `engine/` for heights and one for STL and 3MF, a section in `app/sections.js`, a viewer in `app/`. Steps 2 to 4: a folder `3d/` with its own page. The sitemap and the guide follow.

## Exit checks

- [ ] The owner has chosen, and the choices are written here.
- [ ] Each chosen step has a plan of its own, or this one ends with "not now".
