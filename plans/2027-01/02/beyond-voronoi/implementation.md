Status: Open

# State

- 2 January 2027: survey, trials and page made on the owner's laptop. Nothing was changed in `../voronoi`, nothing was uploaded to the GitHub copy or Firebase.
- The engine was only called, at `539fb92`, by the small program in [source/engine](source/engine/src/main.rs).

- 2 January 2027: parked by the owner. The survey is complete, nothing is half built.

## Where to pick it up

- Star patterns are the nearest: today's engine already made the flat panels exactly, from [main.rs](source/engine/src/main.rs). Around a vase, the engine has to accept openings by their outline, not only by cell centres.
- The folded vase and the seashell export cleanly from [objects.mjs](source/objects.mjs).
- Open in coral: wrong patches at crowded joints, and a flat foot. The standing fan hangs over least.
- Open in the gyroid as a wall, and in bone: two skins that pass through one square of the starting grid.
- Nothing was printed or opened in a CAD program.
- The STEP files were only in `.cache/` on the owner's laptop. The commands below make them again.

## Run it again

`occt-wasm` 5.33.1 is only for the check, in `.cache/beyond`.

| Command in `source/` | What it gives |
| --- | --- |
| `node stiff.mjs <out.json> [name]` | Stiffness of flat nets. `NX=800` for the values of the report |
| `node stiff3.mjs <out.json> <name> 48` | Stiffness in a body |
| `node pieces.mjs` | Two substances: separate pieces, and how the edge moves with the grid |
| `node patches.mjs gyroid 1.5,1 <folder>` | Gyroid, also `bone` with `SEED=6`, and `wall`, as STEP |
| `node objects.mjs <folder>` | Corals, seashell and folded vase as STEP. `SEED=1` for the coral of the report |
| `cargo run --release -- <folder>` in `engine/` | Triangles on a vase and star panels with today's engine |
| `node check.mjs <folder with occt-wasm> <files>` | Reads the files with OpenCascade |
| `node overhang.mjs <folder with occt-wasm> <files>` | Share of the skin that hangs over. `AXES=1` tries six positions |
| `node lean.mjs ../page/data.js` | Share of bars flatter than 45° on an upright wall |
