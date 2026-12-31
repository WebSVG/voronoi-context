Status: Open

# State

31 December 2026, by Claude: 20 designs, the page, and a trial of the new settings in Rust. Nothing of it is on the GitHub copy.

- The trial is the branch `3d-designs` of `../voronoi`, in `core/src/height.rs` and `3d/job.js`. There are no controls for it yet. Colours by height and the standing view are only in [page/make.js](page/make.js).
- Tests there: 91 pass. All 44 test designs are closed solids with 13 mixes of the new settings. Bent shapes are cut into smaller triangles, so files get large: 15 MB for the largest.
- The page was tried in Chrome at 1280, 720 and 390 pixels: all 20 can be turned, no errors, no sideways scroll.
- Not tested: saving answers from the owner's account, a real phone, a slicer, a print. The print notes on the page are judged from the shapes.

| File | What it does |
| --- | --- |
| `page/` | The page, without the parts of the editor it uses |
| `source/stills.mjs`, `source/still.html` | Take the pictures: `SITE=<checkout of 3d-designs> node stills.mjs` |
| `source/together.mjs` | Puts everything for the page into `.cache/ready-3d`, with the same `SITE` |
| `source/page-test.mjs` | Tries that page: `node page-test.mjs <folder for pictures>` |
