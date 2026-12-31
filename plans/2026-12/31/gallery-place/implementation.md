Status: Closed

# State

31 December 2026, by Claude: built as `992dcb8`. Online on both sites as `d479131`, after the owner's OK.

- First section **Choose by picture** and its three pages: `app/library.js`, with `app/icons.js`, `app/sections.js`, `app/main.js` and `app/style.css` in `../voronoi`. The Gallery button under Outline is gone. The guides are updated.
- Headless Chrome at 1366 × 820, 980 × 700, 1000 × 1000 (dark, controls below), 390 × 844 and 844 × 390: all pictures on the three pages, taking a shape, a pattern, only its colours, only its cells, a ready design, Undo, Reset all and the guide. No errors, no sideways scroll. The 37 automatic tests pass.
- After the upload to voronoi-editor.web.app the same checks passed there. 148 files are the same as the local ones, `/.git/config` gives 404.
- Not tested: a real phone, Safari, Firefox, and choosing a file with Import on the page Shape.

The mock-ups that led to it:

- `top/` holds the three versions of the section. `node top/build.mjs <voronoi> <new folder>` makes a copy of the editor with them in it. It fits the editor `a3ab78a`. In a private page on claude.ai, data files must be fetched relative to the page, `import.meta.url` left it empty.
- `source/place.mjs` and `page/` are the first three places, as pictures. They also fit `a3ab78a`.
