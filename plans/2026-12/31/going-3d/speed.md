# How fast the 3D page is

Measured on 31 December 2026 in headless Chrome on omni (Intel Core Ultra 7 258V). Run it again with `node speed-3d.mjs 1,3,6` in `source/`.

**Rule of the owner:** speed things up only where a measurement shows that it is slow and where there is something to gain. The target is an average computer on the internet, not omni. The 2D editor needs none of this. All 3D processing is in Rust, not split between JavaScript and WebAssembly.

## Time from a change to the new shape, in ms

The middle of five runs. "Slower" is the slowing down of the processor by Chrome. **3 times stands for an average computer and 6 times for a weak one. Both are a guess**, not compared with real computers yet. Chrome doesn't slow down the graphics card.

| Cells | Look | Triangles | omni | 3 times slower | 6 times slower |
| --- | --- | --- | --- | --- | --- |
| 60 | Raised | 10,560 | 10 | 28 | 72 |
| 60 | Pebbles | 47,598 | 21 | 71 | 172 |
| 300 | Raised | 34,564 | 41 | 165 | 287 |
| 300 | Pebbles | 156,084 | 84 | 315 | 692 |
| 1,000 | Raised | 68,544 | 120 | 428 | 1,066 |
| 1,000 | Pebbles | 310,116 | 204 | 733 | 1,827 |

## Which step takes it, 3 times slower, in ms

| Cells | Look | Cells, 2D engine | Solid, Rust | Colours | To three.js |
| --- | --- | --- | --- | --- | --- |
| 60 | Raised | 4 | 12 | 9 | 2 |
| 60 | Pebbles | 4 | 30 | 31 | 6 |
| 300 | Raised | 24 | 108 | 28 | 5 |
| 300 | Pebbles | 16 | 166 | 111 | 21 |
| 1,000 | Raised | 53 | 324 | 42 | 9 |
| 1,000 | Pebbles | 53 | 448 | 192 | 41 |

Turning costs 2 to 4 ms for one picture on the graphics card of omni.

## What follows

| Step | State |
| --- | --- |
| Up to 300 cells on an average computer | About 0.3 s at most. Nothing to do. The spinner comes after 0.2 s |
| Solid in Rust, many cells | First candidate. Raised and Pebbles cost nearly the same extra time, so it is probably the frame with its many holes. To be checked with a profile. Try a better way of joining the holes before SIMD or several cores |
| Colours in JavaScript | Second candidate. Move them into the core, or give each cell one colour on the graphics card |
| Skin and Foam | Much heavier, see [processing.md](processing.md). SIMD and several cores are for them |

Not measured: a real average computer, a phone, a weak graphics card.
