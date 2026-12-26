# Interface mock-ups

Open an HTML file in a browser. The pattern is live; saving, importing, picture density and link sharing are placeholders. The font loads from Google Fonts, and falls back to a system font offline.

- `a-one-panel.html`: every control in one column (recommended)
- `b-on-the-drawing.html`: sizes typed on the drawing, five buttons with small groups
- `c-try-next.html`: six suggested next patterns, controls along the bottom

`source/logic.js` holds the pattern maths and the interaction code, and `source/build.py` holds the three layouts. They made the canvas version at https://claude.ai/artifact/Wif2hTw5ry22doWUaqgkYu. The paths in `build.py` point to a temporary folder, so change them before running it. This is mock-up code, not the start of the real editor.
