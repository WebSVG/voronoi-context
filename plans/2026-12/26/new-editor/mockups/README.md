# Interface mock-ups

Open an HTML file in a browser. The pattern is live; saving, importing, picture density and link sharing are placeholders. The font loads from Google Fonts, and falls back to a system font offline.

- `a2-collapsible.html`: **version 2, with shortcuts, was chosen on 26 December 2026** and built in the new editor. The chosen mock-up A with collapsible sections and "Try next", in three versions: stacked, shortcuts on the edge, four groups. Buttons at the top switch the version and the window height. It also shows the picture mode for displacement and turbulence. Edit this file directly. Private page: https://claude.ai/artifact/FgxKCycE6arfgjZQ7zirjA
- `a-one-panel.html`: every control in one column (chosen on 26 December 2026)
- `b-on-the-drawing.html` (not chosen): sizes typed on the drawing, five buttons with small groups
- `c-try-next.html` (only its pictures were kept): six suggested next patterns, controls along the bottom

`source/logic.js` holds the pattern maths and the interaction code, and `source/build.py` holds the three layouts. They made A, B, C and the canvas version at https://claude.ai/artifact/Wif2hTw5ry22doWUaqgkYu. The paths in `build.py` point to a temporary folder, so change them before running it. This is mock-up code, not the start of the real editor.
