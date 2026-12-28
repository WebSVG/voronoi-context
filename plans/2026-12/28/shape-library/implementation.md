Status: Closed

# State

28 December 2026, by Claude:

- Drew 36 candidates and wrote their texts. No change in `../voronoi`, and no editor code.
- Checked with the engine at `879b9fa`: all 36 pass `check()`, give the same cells after a trip through a link, and export SVG and DXF without broken numbers.
- Opened the longest link (octopus, 21,600 characters) in the live editor in Chromium. It loads. The editor's own Copy link stops at 8,000 characters, so it would refuse this and many other designs.
- Looked at the page on 1300 × 900 in light and dark, and on 375 × 812 in light.
- Not tested: real cutting or printing, other browsers, very small cells against a real tool. Sizes are starting points.

Later the same day, after the owner's choices:

- Wrote `follow.mjs` and gave 22 designs new cells. All 52 versions pass `check()`, survive a link and export SVG and DXF.
- The page shows the 30 kept designs, with both versions where there are two. Looked at it on 1300 × 900 and 375 × 812. Still no editor code.

After the owner saw no difference between first and new:

- Cause: the buttons New and First only saved a choice and never changed the picture. Only a separate button, Show first, did.
- Now both pictures stand side by side with the choice under each. In the large view, choosing also shows that version.
- Checked: the two pictures differ in all 22 pairs, the large view changes, no sideways scroll on 1300 × 900 and 375 × 812, no errors in the console.
- The three choices saved before this (H04, H08, H11, all new) may have been tries. The owner should check them.

Built in the evening of 28 December 2026, after "please proceed", on `next` and on the GitHub copy. Firebase waits for the owner.

- `engine/follow.js` is a new, faster version of `source/follow.mjs`. Distances and thickness come from a grid of 200 places, so it takes about 0.05 to 0.4 seconds for up to 300 cells and 1.5 seconds for 1,000, plus 0.1 to 0.4 seconds once for each new outline. It gives exactly the number asked for, and mirrors the cells when the outline is the same left and right. The library keeps the cells the owner saw.
- `app/library.js` is the window, `app/library/` holds the designs. `source/export.mjs` writes that folder from `page/designs.json` and `source/texts.mjs`, with texts for the public.
- Copy link works for all library designs: the link names the reference and the settings, at most 1,200 characters. Links use the references, so never change or reuse one.
- Cell centres are hidden when a library design opens, because hundreds of dots hide the pattern. Claude's choice.
- Checked: 31 automatic tests pass. In Chromium at 1300 × 900 side and below, 700 × 900, 390 × 844 and 568 × 320, partly light and partly dark: opening designs, undo, a copied link, an imported SVG with a hole, the guide.
- Not tested: a real phone, Safari, Firefox, real cutting.

Online on both sites as `91fcb6f` on 28 December 2026, after the owner tested the GitHub copy.

- The owner saw that the small picture of the giraffe coat did not match the design. Cause: a shortcut rounded every corner of the small pictures, whatever the design's own roundness. Now `source/export.mjs` draws them from the real cells, and stops when the area of a picture is more than 1% off.
- All 36 pictures were compared with the designs in the browser: at most 0.17% of the pixels differ. The old giraffe differed in 4.09%.
- The live site has the same 111 files as the repository, and the library was opened there.

## Make the page again

Run in `source/`, with `voronoi` next to this repository. The first line is only needed after a change to the second versions, and takes about 2 minutes:

```text
node --no-warnings draw-second.mjs
node --no-warnings build.mjs
```

It writes the data to `page/` and the complete page to `.cache/library-page/`. With names, such as `build.mjs owl cat`, it only makes the contact sheet `.cache/sheet.html`. To see the page, serve `.cache/library-page/` with `python -m http.server`.

| File | What it holds |
| --- | --- |
| `source/shapes.mjs` | Outline, cell centres and settings of each candidate |
| `source/kit.mjs` | Tools for drawing and placing cells |
| `source/follow.mjs` | Places cells that follow an outline |
| `source/second.mjs` | Settings of the second versions. The results are in `second/` |
| `source/compare.mjs` | First and second version side by side |
| `source/texts.mjs` | Reference, title, story, use, own settings |
| `page/designs.json` | The finished designs in the format of the editor |
