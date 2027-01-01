Status: Open

1 January 2027: three mock-ups built and tried at 1280 and 390 px wide. Choosing, sliders, handles, Done, Cancel and opening again work in each. Not tried on a real phone.

Later that day: built into the 3D page as `3d/studio.js`, mock-up A with the button of B and the drawing on the cut. See [measures in the 3D picture](../measured-3d/implementation.md).

In the evening: the page became "Turn 2D into 3D", with moving pictures (`3d/turning.js`), form, bend and climb for a flat piece, and ready designs that open there first. All 27 ready designs open without an error. Not tried on a real phone.

Later that evening:

- The line on the lamp shade came from patterns whose cells did not fit a whole number of times around. They were made for a flat rectangle. Rows now close with a whole number, and distances go the short way around. All 13 patterns on both objects were looked at and measured at the seam.
- X under Cut showed its glass plane turned by a quarter, across the cut. The cut itself was right.
- Extras with Plain grey is gone. Stand it upright moved to 2D into 3D. The sentence about STEP is gone.
- One set of centres for 2D and 3D: `flat` in the design holds the drawing from before, `wrap` and `unwrap` in `app/design.js`, the sheet in `engine/around.js`. Free cells are the same as before, compared with the core.
- Tests in `core/tests/sheet.test.mjs`: 20 times there and back give the same bytes for STEP and STL, also after a cell was moved. Both sides of the sheet fit together. Not tried on a real phone.
- The Outer rim of the sheet is not used in 3D, where the rim follows from the bar width. That was so before.
- The choice Same cells or Same cell size is `solid.dense`, cells for each square cm. Tests go from 100 to 200 mm high and back in steps of 1 mm.
- Around an object there are at least 3 cells.
