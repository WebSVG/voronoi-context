Status: Open

# State

2 January 2027: the owner read the report and answered. The foam rule is built on `next` and on the [GitHub copy](https://websvg.github.io/voronoi/3d/), not on Firebase.

## Foam only with whole cells

- `starts` in `core/src/foam.rs` is now the depth where foam begins, for Auto and for Foam chosen by hand. It is 0.8 cell widths below the first layer under the net, so 1.45 cell widths with thin bars, and more with thick ones. [whole.rs](source/lab/src/bin/whole.rs) tried 24 mixes of object, cells and bars with 3 patterns each: the first whole cell comes 0.6 to 0.75 widths below that layer in every one where it fits. The 1.6 of the report was the depth with many whole cells.
- The rule that pressed foam together for thin walls is gone.
- Older designs open. Auto with a shallower depth gives two nets. Foam chosen by hand gets as deep as the first whole cell, or two nets where that doesn't fit.
- **With the sizes at first, neither the vase nor the lamp shade has room for foam.** The neck of the vase allows 8 mm. The lamp shade allows 22 mm and needs 27, so a few more cells are enough. The page says so.
- The ready Foam lamp was too shallow. It has 150 cells instead of 70, 19 mm depth, and a wider top.
- Tests: a new one counts whole cells, and all others pass, in Rust, in the engine and for the shapes. One test of the colours of ready designs had failed since `a402a41`, because it did not know that bars carry the colours. Only the test was wrong, and it is fixed. `page-test.mjs` pressed everything at 390 and 1280 pixels without an error.
- The numbers in `data/wall.json`, `cuts.json` and `layers.json` were made with the engine of 1 January 2027, `539fb92`. Today's engine no longer makes foam of 8 to 20 mm there.

## The report

- Shapes were made with the engine in `../voronoi/core`, read only, and measured with [source/lab](source/lab/). Seeds and the bridge were measured with [openings.mjs](source/openings.mjs) and [bridge.mjs](source/bridge.mjs). Results are in [data/](data/), explained in [results.md](results.md).
- The page was looked at in Chrome at 390 and 1200 pixels, light, and measured at 720 pixels and in the dark theme as well. Nothing runs over the side, every button and slider was used, no script errors.
- Not tested: a print, a slicer, a real lamp, heat, a real phone.

To repeat, in this folder: `cargo run --release --manifest-path source/lab/Cargo.toml --bin wall -- <file>`, the same with `--bin more -- <file> inside 200`, `node source/openings.mjs <file>` and `node source/bridge.mjs <file> 1`. Set `CARGO_TARGET_DIR` to a folder in `.cache/`.

Next: the owner tries the foam rule. Objects go on in [Objects and their seeds](../object-list/plan.md).
