Status: Open

# State

31 December 2026, by Claude: online on the GitHub copy, commit `2830e49`: all 20 designs, the new settings, choosing shape and pattern by picture in 3D, and one design for 2D and 3D. Described in [3d/README.md](https://github.com/WebSVG/voronoi/blob/next/3d/README.md).

- Tests: 2,880 mixes of relief, highest place, form, rim and floor on three designs, and every pattern on every simple outline, are closed solids. So are the 20 ready designs.
- Tried in Chrome from 390 to 1280 pixels, light and dark: swapping parts, going to 2D and back, undo across both. No errors.
- Old saved settings of the 3D page (`voronoi:three`) are dropped. They were online for a few hours only.
- Bent shapes are cut into smaller triangles, so files get large.
- Not tested: a real phone, a slicer, a print, Safari and Firefox.

| File in `source/` | What it does. All take `SITE=<checkout>` |
| --- | --- |
| `ready-pics.mjs` | Takes the pictures of the ready designs into `3d/ready/` |
| `grid.mjs` | Makes [combine.png](combine.png) |
| `combine-test.mjs`, `look.mjs` | Try the page and take pictures into a folder |

Second round, commit `f12ee97`, after the owner tried it:

- Colours from low to high were lost in 2D and with raised bars. Now one place works them out for both pages.
- Gradients did nothing on a level piece, such as the giraffe tray. Now they go from the edge to the middle. `source/gradient-test.mjs` tries gradients on all 20 designs. Whirl bowl, mask and cat have open cells, so there the colours of the cells rest. In the pen holder the coloured cells are at the bottom, seen from the top.
- The pictures of shapes come faster, see [speed](../going-3d/speed.md#pictures-for-choosing-a-shape).

Third round, commit `7f0dbd8`:

- The bar jumped when 2D opened, because the page learned only from `main.js` where the controls are. Now `app/theme.js` works this out, and both pages call it before they are drawn. `../switch-2d-3d/flash.mjs` writes down every change of the bar while a page opens, for six window sizes and both places of the controls. All 24 cases stand still.
- The Ready designs button in 3D always shows soap dish, honeycomb skyline, lotus and cat, chosen by the owner.
- The owner finds the speed with three workers good and justified.

The first proposals, before the page had these settings:

31 December 2026, by Claude: 20 designs, the page, and a trial of the new settings in Rust. 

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
