Status: Open

# State

## The butterfly

31 December 2026, by Claude: built as `abf46d8` and online on the GitHub copy. Not on Firebase.

- `parts` holds the number of a colour in the palette for each ring of the outline. A cell belongs to the ring with its largest piece. Another outline, the colours of a pattern, One colour and Mix colours end it. + and − are off while it is on, because each colour has its place.
- The two colours can be picked under Make as before.
- 41 automatic tests pass, 4 of them new in `engine/test/parts.test.js`.
- Headless Chrome at 1366 × 820 and 390 × 844 (dark): opening it, picking another colour, mixing, one colour, Undo, another shape, the 3D page. No errors.
- A cell that reaches over two wings, possible after a change of the cells, has only one colour.
- STL and DXF have no colours.
- Not tested: a real phone, Safari, Firefox.

## The website

Online as `7eb71bc` of `HomeSmartMesh/homesmartmesh.github.io`, checked in headless Chrome. Its link carries `parts`, and also a mix and an order of the cells that give the same colours in the Firebase version `d479131`, which does not know `parts`. Both were checked: 120 orange and 72 yellow cells.

## Eight more designs, ten files

Built as `4a3e4c5` and online on the GitHub copy. Not on Firebase.

- The colours are in [source/colours.mjs](../../28/shape-library/source/colours.mjs) of the shape library, and `export.mjs` there puts them into the designs.
- A cell gets the colour of the last area that holds the middle of its largest piece, all others the first colour.
- 42 automatic tests pass. Headless Chrome at 1366 × 820 and 390 × 844: all ten, mixing, Undo, the owl in 3D. No errors.
- After a change of the number of cells, the edge between two colours can be a bit uneven.
- Stag, sunflower and the b versions are too large for a link after a change of the cells. That was so before.
- Not tested: a real phone, Safari, Firefox.
