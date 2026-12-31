Status: Open

# State

31 December 2026, by Claude: built as `abf46d8` and online on the GitHub copy. Not on Firebase.

- `parts` holds the number of a colour in the palette for each ring of the outline. A cell belongs to the ring with its largest piece. Another outline, the colours of a pattern, One colour and Mix colours end it. + and − are off while it is on, because each colour has its place.
- The two colours can be picked under Make as before.
- 41 automatic tests pass, 4 of them new in `engine/test/parts.test.js`.
- Headless Chrome at 1366 × 820 and 390 × 844 (dark): opening it, picking another colour, mixing, one colour, Undo, another shape, the 3D page. No errors.
- A cell that reaches over two wings, possible after a change of the cells, has only one colour.
- STL and DXF have no colours.
- Not tested: a real phone, Safari, Firefox.
