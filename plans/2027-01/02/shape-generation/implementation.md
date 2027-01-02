Status: Open

# State

2 January 2027: the report is ready for the owner. No editor code was changed, and nothing was uploaded to the GitHub copy or to Firebase.

- Shapes were made with the engine in `../voronoi/core`, read only, and measured with [source/lab](source/lab/). Seeds and the bridge were measured with [openings.mjs](source/openings.mjs) and [bridge.mjs](source/bridge.mjs). Results are in [data/](data/), explained in [results.md](results.md).
- The page was looked at in Chrome at 390 and 1200 pixels, light, and measured at 720 pixels and in the dark theme as well. Nothing runs over the side, every button and slider was used, no script errors.
- Not tested: a print, a slicer, a real lamp, heat, a real phone.

To repeat, in this folder: `cargo run --release --manifest-path source/lab/Cargo.toml --bin wall -- <file>`, the same with `--bin more -- <file> inside 200`, `node source/openings.mjs <file>` and `node source/bridge.mjs <file> 1`. Set `CARGO_TARGET_DIR` to a folder in `.cache/`.

Next: the owner reads the report and answers the three questions in [plan.md](plan.md).
