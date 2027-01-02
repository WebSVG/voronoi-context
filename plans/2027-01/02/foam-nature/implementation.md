Status: Open

# State

2 January 2027: the page is ready for the owner. The foam styles are on the GitHub copy as a trial, version `7fe0f611`.

- Looked at in the built-in browser at 390 pixels in the dark theme and at 1200 pixels in the light one. Nothing runs over the side at 390 pixels, no script errors. Not tested: a real phone, Safari.
- To repeat, in `source/`: `node gap.mjs` and `node settle.mjs`, about 10 seconds each, then `node page/build.mjs`.

Foam styles, in the editor:

- `3d/nature.js` holds the styles and `natureOf(design, id)`, which fits cells, bars and depth to the object. It keeps foam to about 650 cells in all, so a tap takes 1 to 3 seconds here. `3d/ready.js` uses the same styles through `nature`.
- Windows in the flat ends are `tips` in `wall_of`, `core/src/foam.rs`. They stay 0.35 mm from the edges of a hollow: closer, the curved edges crossed in the triangles, and the tests found open edges.
- Tests passed: Rust (wall, foam, exact), `objects.test.mjs`, `shapes.test.mjs`, engine, and every button and slider of the 3D page at 1280 and 390 pixels. Every style is closed as STL on vases and lamp shades of several sizes and on the ball. Nothing was printed.
- STEP files of the ready styles are large: soap foam 4 MB, milk foam 37, plant pith 75, lava foam 144. STL is 1 to 29 MB.

Next: the owner tries the styles and says which stay.
