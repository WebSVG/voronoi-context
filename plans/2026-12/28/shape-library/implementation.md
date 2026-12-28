Status: Open

# State

28 December 2026, by Claude:

- Drew 36 candidates and wrote their texts. No change in `../voronoi`, and no editor code.
- Checked with the engine at `879b9fa`: all 36 pass `check()`, give the same cells after a trip through a link, and export SVG and DXF without broken numbers.
- Opened the longest link (octopus, 21,600 characters) in the live editor in Chromium. It loads. The editor's own Copy link stops at 8,000 characters, so it would refuse this and many other designs.
- Looked at the page on 1300 × 900 in light and dark, and on 375 × 812 in light.
- Not tested: real cutting or printing, other browsers, very small cells against a real tool. Sizes are starting points.

## Make the page again

Run in `source/`, with `voronoi` next to this repository:

```text
node --no-warnings build.mjs
```

It writes the data to `page/` and the complete page to `.cache/library-page/`. With names, such as `build.mjs owl cat`, it only makes the contact sheet `.cache/sheet.html`. To see the page, serve `.cache/library-page/` with `python -m http.server`.

| File | What it holds |
| --- | --- |
| `source/shapes.mjs` | Outline, cell centres and settings of each candidate |
| `source/kit.mjs` | Tools for drawing and placing cells |
| `source/texts.mjs` | Reference, title, story, use, own settings |
| `page/designs.json` | The finished designs in the format of the editor |
