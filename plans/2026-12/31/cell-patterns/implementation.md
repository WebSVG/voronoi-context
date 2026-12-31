Status: Open

# State

31 December 2026, by Claude: built as `a3ab78a` and online on the GitHub copy. Firebase still has `c5c858b`.

- 13 patterns in `engine/skins.js`, "Both", palettes, new cells for a new outline, and one window **Gallery** with 25 shapes, 13 patterns and 36 ready designs. Since then it became [a section of its own](../gallery-place/implementation.md).
- The 37 automatic tests pass.
- Headless Chrome at 1440 × 900, 1000 × 1000 (dark) and 390 × 844: patterns on box, butterfly and leaf, another number of cells, all four looks, palette, Undo, Follow the outline, Reset all, SVG of both and of pieces, an old link. No errors, no sideways scroll.
- Not tested: a real phone, Safari, Firefox, real cutting, very small cells against a real tool.

The concepts were 17 patterns drawn with the engine of `96fcf3a`.

| File | What it holds |
| --- | --- |
| `page/patterns.js` | The patterns of the concepts page, their spreads and colours |
| `page/index.html` | The page. It needs the files of `../voronoi/engine` in a folder `engine` beside it |
| `source/outlines.mjs` | Writes `page/outlines.js` from the shape library |
| `source/shapes.mjs` | Writes `voronoi/app/library/shapes.js`, the outlines for the tab Shapes |
| `source/menu.mjs`, `source/chrome.mjs` | Draw the menus into the real editor and take the four pictures. Need Chrome |
