Status: Open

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
