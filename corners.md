# Round corners and the tool diameter

As of 27 December 2026, online on both sites, commit `404b75f` of WebSVG/voronoi.

## The bug

Some corners looked sharp although Roundness was on. Such a corner is really two corners with a tiny side between them. The old curves were at most half as long as a side, so next to a tiny side they were tiny too.

## The new way

1. Shrink the cell: every side moves inwards by the radius r. Sides that vanish are dropped.
2. Smooth the corners of the small cell with two arcs each. Roundness decides how much.
3. Grow it again by r. The sides return to exactly where they were, and every corner becomes an arc of radius r or more.

r is at least half the tool diameter. A cell without room for a circle of that radius is left out. Cells now consist of straight lines and true circular arcs only, and SVG and DXF hold them as arcs. DXF files became smaller.

Cells with an inward corner or a hole exist only in imported outlines. They go through the same steps with fine polygons: lines of 0.05 radians per step, sides 0.0004 r inside the true ones, so the error is on the safe side.

## Roundness together with a tool

Asked for by the owner on 27 December 2026, on the branch `next` (`aafde5d`), not online yet. A tool rounds the cells by itself, so the lower part of Roundness had almost no effect.

- With a tool, Roundness starts at a locked minimum. There the cells have exactly the shape the tool leaves. The locked part of the slider is hatched.
- Every step above the minimum makes the cells rounder, up to 100. A test checks this in steps of 5.
- The minimum is 110 × tool radius / radius of the largest circle in the middle cell, at most 95. Measured on four patterns, this is the roundness that rounds the cells about as much as the tool does.
- The design keeps the roundness that was chosen, so it comes back when the tool gets smaller.

## What the tests prove

`engine/test/corners.test.js`, 24 of 24 engine tests pass:

- In more than 1000 cells, at every checked point of the edge, a circle of the tool's size touches that point and stays inside the cell (0.000001 mm).
- No kink between lines and arcs. Bars are exactly as wide as asked for (0.000001 mm).
- Areas match the formulas for a rectangle and a triangle.
- An independent DXF reader (ezdxf) reads the file without errors, with the right size, and finds no arc below the tool radius.

## Limits

- The outline itself is not changed. A tool that cuts around an imported shape may not reach its inward corners.
- For Pieces the tool runs between the cells, so the bars must be at least as wide as the tool. The editor says so.
- The owner was asked to open the new DXF in Fusion 360 and answered “all good, go ahead”, without naming the program.
