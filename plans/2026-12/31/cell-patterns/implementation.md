Status: Open

# State

31 December 2026, by Claude: mock-ups only, no editor code.

- 17 patterns drawn with the engine of `96fcf3a`, looked at on a box, a leaf, a cat and a whale. Placing the cells and drawing took 2 to 100 milliseconds each in Node on the owner's computer.
- The page was tried in headless Chrome at 1280 × 900, 390 × 844 and 800 × 900 (dark): outline, what to take, another one, keep and drop, both questions. No errors, no sideways scroll.
- Not tested: a real phone, Safari, real cutting, and very small cells against a real tool. The numbers are starting points.

| File | What it holds |
| --- | --- |
| `page/patterns.js` | The patterns, their spreads and colours |
| `page/index.html` | The page. It needs the files of `../voronoi/engine` in a folder `engine` beside it |
| `source/outlines.mjs` | Writes `page/outlines.js` from the shape library |
| `source/menu.mjs`, `source/chrome.mjs` | Draw the menus into the real editor and take the four pictures. Need Chrome |

To see the page, copy `page/` and `voronoi/engine` to `.cache/pat/` and start a web server.
