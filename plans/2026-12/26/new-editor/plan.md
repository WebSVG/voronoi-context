# A new editor beside the old one

Opened 26 December 2026. [Implementation and checks](implementation.md)

Outcome: a new interface with real-world size and better SVG import, built beside the old editor, so that nothing changes for its users until the owner approves the switch. What the owner asked for is in the [goals](../../../../specification/spec.md#goals).

## What limited the classic editor

The core idea is strong: cells follow a shape’s outline instead of being cut by it, and an image can control their density. The last code change was in July 2024, and four things in the code block the next step.

| What the code does today | Why it matters | Proposed change |
| --- | --- | --- |
| Exports pixel sizes with no physical unit; the millimetre display is only a label | Parts arrive at the wrong size in CAD | Size in mm or inches, written into the SVG, plus DXF export |
| Accepts only an SVG with exactly one path at the top level | Files with layers, groups or several paths are rejected | Read nested groups and basic shapes, then let the user pick the outline and holes |
| Finds what is inside a shape by asking the browser what is drawn at a screen position | The engine needs a visible page, so it cannot run in a plugin or on the command line | Calculate it geometrically |
| Places seeds with unseeded random numbers | The same settings never give the same pattern again unless the seeds are exported | A seed number, so a pattern can be repeated and shared as a link |

## The choice of the interface

Mock-up A was chosen, with the “Try next” pictures from C and collapsible sections. The mock-ups are in [mockups](mockups/README.md), with a live pattern to try.

| Mock-up | How it works | Good for | Weak point |
| --- | --- | --- | --- |
| A. One panel | Drawing on the left, every control in one fixed column on the right | Seeing everything that can be done; quick repeated changes | The column needs a tall enough window |
| B. On the drawing | Type sizes on the drawing itself; five buttons open one small group each | The largest, calmest drawing; tablets | Only one group is visible at a time |
| C. Try next | Six small pictures show where to go next; all controls run along the bottom | People who do not know what the settings mean | The drawing gets less height |

Two findings support A. Figma tried floating panels and [went back to fixed ones](https://www.figma.com/blog/our-approach-to-designing-ui3/), because they cramped the canvas on small screens and slowed heavy users. A [survey of pattern tools](https://www.cs.purdue.edu/homes/bbenes/papers/Gieseke21CGF.pdf) found that abstract parameters confuse people, and that controls placed on the drawing are clearer. So sizes are dragged on the drawing, and settings are named after what they change.

### What the user does

1. Open the page. A finished pattern is already there.
2. Set the size in mm, cm or inches, by typing or by dragging the edge.
3. Pick an outline, or import one.
4. Adjust the cells, bars and corners.
5. Move, add or remove single cells.
6. Save an SVG or DXF at real size, or copy a link.

### What happens to each old control

| Old control | New control |
| --- | --- |
| View width and height in pixels, “show unit”, unit ratio | Width, height and unit, with handles on the drawing |
| Seeds, maximum seeds | How many |
| Sampling, “walls away / stick” | Evenness |
| Map, cost against distance, cost power | Smaller cells at: side, centre, edge, or your own picture |
| Space between cells | Bar width, in real units |
| Edges, quadratic, cubic, minimum cell edge | Roundness |
| Separate choices for what to view and what to export | One choice: frame, pieces or lines. What you see is what is saved |
| Mouse: add, move, remove | The same three tools, above the drawing |
| Random colours | Pieces, with the colours kept in the file |
| Export seeds | Kept, so old seed files still open. A link does the same for simple patterns |
| Displacement and turbulence filters | Kept, in a picture mode that switches CAD export off |
| None | Relaxation, among the rarely used functions |
| None | Undo and redo, outer rim, DXF |

## Decisions

All by the owner, 26 December 2026.

| Decision | State |
| --- | --- |
| Mock-up A, one panel on the side, with "Try next" from C | Closed |
| Version 2 of [a2-collapsible.html](mockups/a2-collapsible.html), sections with shortcuts on the edge | Closed |
| Export at real size. The old README listed this as a discarded feature, but it was the most repeated request | Closed |
| Displacement and turbulence stay, in a mode of their own that leaves CAD export | Closed |
| The implementation starts on the branch `next` | Closed |
| Blue theme, chosen over green, grey and orange | Closed |

## Exit checks

- [x] The owner tried the editor and approved the interface, after six rounds of feedback.
- [x] The saved SVG and DXF files are fine, said the owner. The programs were not named.
- [x] All engine tests pass.
