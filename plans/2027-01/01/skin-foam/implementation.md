Status: Open

# State

1 January 2027, by Claude: review, tests, diagrams and the page with four menus are done. No editor code, nothing on the two sites. Waiting for the owner's choice.

| Path | What it is |
| --- | --- |
| `trial/` | Rust trial of both functions, about to be thrown away or moved into `core/` of the editor. Job layout in `trial/src/lib.rs` |
| `source/build.sh` | Builds the trial, natively and as `page/trial.wasm` |
| `source/stage.mjs [pics\|flat]` | Puts the page together, and takes its pictures |
| `source/check.mjs <folder>` | Opens the page at four widths and presses every button |
| `source/speed.mjs 1,3,6` | The times in Chrome. Copy `page/trial.wasm` to `.cache/trial-wasm/simd.wasm` first |
| `source/count.mjs` | Counts the buttons of the two pages of the editor |
| `check.exe all 0..3`, `depth.exe` | Closed solids for all mixes, and the way from Skin to Foam |

Page check in Chrome at 360, 390, 720 and 1280 pixels, light and dark: no errors, nothing sticks out sideways, 283 presses in the four menus without a failed shape.

Known faults of the trial: see [test.md](test.md#faults-and-what-is-not-tested).
