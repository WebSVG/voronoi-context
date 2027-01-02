# A library for 1000 designs and more

Opened 2 January 2027. [State](implementation.md), [numbers](results.md)

Outcome: the owner has chosen how people find a design among 1000 and more, with pictures at every step. **Mock-ups only. No editor code, nothing on the GitHub copy.**

The page is [Library for 1000 designs](https://claude.ai/artifact/Wi38qJxYwcaiDC12YR6gVe), private to the owner. Its source is in [page/](page/).

## Four versions

All show the same 1008 designs of 91 objects. A design opens in 3D, with a picture at both ends of each slider, live pictures of ten colours, the other cells on this object, and the same cells on other objects.

| Version | Idea | Good | Weak |
| --- | --- | --- | --- |
| A Shelves | Picture tabs, one row for each object | Known from app stores, few taps | Long: 91 rows. Cells and colours can't be searched across objects |
| B Wall | Everything at once, filters made of pictures, a grip to fly through, two fingers for the size | Grows best, shows one of each object first | More taps when several filters are needed |
| C Steps | Five questions: for what, object, cells, colour, size | Easiest for beginners, loads least | Slow for people who only want to look around |
| D Map | Objects downwards, cells sideways | Shows how everything combines | Hard to find one thing |

![Shelves](page/shots/shelves.webp) ![Wall](page/shots/wall.webp) ![Steps](page/shots/steps.webp) ![Map](page/shots/map.webp)

## Decisions

| Question | State |
| --- | --- |
| Version | Open, owner. Recommended: B, with the large picture tabs of A as its first filter. C later as "Help me choose", D not now |
| Tabs in Ready designs | Idea of the owner. Good as the first step, but the largest tab holds 216 designs, so filters are needed too |
| Algorithms beyond Voronoi | Parked by the owner, 2 January 2027 |
| Pictures | Proposed: one file for each design, 168 pixels, taken by script from the recipe |

### The owner's answer, 2 January 2027

- **B, the wall, with the picture tabs of A on top.** Every filter can be cleared from the top, one by one.
- It has to be clear **what is ready-made and what is adjustable.**
- The full list of objects goes out of the editor. **The forms beside an open object are only those of its own family,** and all its sliders and "Seen from above" stay.
- **One way in for finished objects:** the library. The section Turn 2D into 3D goes. The outline belongs to 2D, and the button 3D gives a flat drawing its height.
- **A card can be taken in parts,** with checkboxes: form and size, cells, surface, colours. All are ticked at first. Only form and size is what wrapping was.
- **What doesn't go with the design as it is stays in sight, in grey.** A tap asks, and shows the flat rectangular panel that makes it possible. Only such a panel can be wrapped.
- **2D stays a page of its own,** and patterns stay the most important part there.
- The owner goes step by step and tests on the GitHub copy. The name "Library", with "Take a whole design, or only parts of it", is a proposal. In the code it is one word, `LIBRARY` in `app/library.js`.

### Ready-made and adjusted

| Ready-made | Replaces | Keeps |
| --- | --- | --- |
| A card of the library | What is ticked, at first everything. One Undo brings the old design back | What is not ticked |
| A form of the same family | All sizes and the outline from above | Cells, style, colours |
| A style, such as Lava foam | Cells, bars, surface, depth, wall, colours | Form and size |

Every other control changes one thing. After that the style or the form says "adjusted", and the style has a button that brings it back.

## What a recipe needs for it

Each entry is an object and a look. To filter, a recipe needs: the group (tab), the kind of cells, the colour family, whether light shines through, and one line on its use. The recipes of the objects are in `app/recipes.js` of the work on objects. A look of its own, apart from the object, is what lets 91 objects become 1008 designs.

## Exit checks

- [ ] The owner has tried the versions on the phone and chosen.
- [ ] The chosen version has a plan for building, with the objects that exist by then.
