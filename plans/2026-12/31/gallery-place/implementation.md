Status: Open

# State

31 December 2026, by Claude: mock-ups only. The editor `a3ab78a` has the gallery window under Outline and was not changed.

- `top/` holds the three versions of the section at the top. `node top/build.mjs <voronoi> <new folder>` makes a copy of the editor with them in it. Serve that folder to see it.
- Tried in headless Chrome at 1366 × 820, 1000 × 900 (dark, controls below) and 390 × 844: every page draws all its pictures (13, 29, 36). Taking a pattern, a shape, mixing both in one visit and Undo work. No errors, no sideways scroll.
- The private page was looked at in the Claude app on the computer, and loads. Data files there must be fetched relative to the page: `import.meta.url` left it empty.
- Not tested: a real phone, Safari, Firefox. Saving the choice in the database was not tried. Saving files, the link and the guide are off in the mock-up.
- `source/place.mjs` and `page/` are the first three places, as pictures.
