# Parametric 3D objects as recipes

Opened 2 January 2027. [State](implementation.md)

Outcome: a base that can grow to about 1000 objects, each with a few sliders and a wide variety of shapes. A new object is one line of data, with no new page code. The owner asked to experiment with richer parametric shapes, vases, containers and organizers on the GitHub copy, even if not final ([words](../../../../owner-words.md)).

## Parts

| Part | What | Where in WebSVG/voronoi |
| --- | --- | --- |
| Object | A formula with its sizes: vase, lamp, pot, box, ball | `OBJECTS` in `app/objects.js`, and `core/src/` |
| Group | What people look for, such as Plant pot or Battery crate: name, icon, starting surface, note | `GROUPS` in `app/objects.js` |
| Recipe | One line: id, name, sizes that differ, and if needed its own first sliders, cells and note | `RECIPES` in `app/recipes.js` |

To add one: a line in `RECIPES`, then `node --test core/tests/recipes.test.mjs`, then `node source/thumbs.mjs thumbs` here for its picture. The id is saved in designs, so it never changes.

## What a formula can do

- **Side line of a round object:** foot, widest place, neck and rim of a vase. For the others bottom, top, belly, a curve, and rings that stand out.
- **From above:** round, oval, corners, waves or petals, with how many, how strong and a twist. Cells keep their size and the wall its thickness. Only the round one has formulas for STEP. The others are 3MF and STL.
- **Box with rooms:** the contents set the size. Rooms across and deep, their width and depth, height, inner walls, round corners. The cells are on the outer wall only. No STEP yet.

The page shows three to five sliders first. The rest is folded.

## Decisions

| Question | Decision | Who |
| --- | --- | --- |
| Experiment on the GitHub copy | Yes, also if not final | Owner, 2 January 2027 |
| Focus | Voronoi and the base for parametric objects. Formulas beyond Voronoi are parked | Owner, 2 January 2027 |
| Library for 1000 | Has [its own plan](../library-scale/plan.md). Until it is chosen, objects are added to the page in the simplest way | Coordinator |
| Animals | Have [their own plan](../animal-collection/plan.md) and come in as recipes | Owner |

## Exit checks

- The owner has tried the objects and said which stay.
- One battery crate was printed and the batteries fit.

## Later

- The library needs for a recipe: what it is for in one line, and which looks suit it.
- Phone stand: a bent plate, a new formula.
- STEP for boxes, as they are flat walls and round corners. A label field and handles on the crate.
