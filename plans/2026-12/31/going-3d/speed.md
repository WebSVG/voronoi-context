# How fast the 3D page is

Measured on 31 December 2026 in headless Chrome on omni (Intel Core Ultra 7 258V). Run it again with `node speed-3d.mjs 1,3,6` in `source/`.

**Rule of the owner:** speed things up only where a measurement shows that it is slow and where there is something to gain. The target is an average computer on the internet, not omni. The 2D editor needs none of this. All 3D processing is in Rust, not split between JavaScript and WebAssembly.

## Time from a change to the new shape, in ms

The middle of five runs. "Slower" is the slowing down of the processor by Chrome. **3 times stands for an average computer and 6 times for a weak one. Both are a guess**, not compared with real computers yet. Chrome doesn't slow down the graphics card.

| Cells | Look | Triangles | omni | 3 times slower | 6 times slower |
| --- | --- | --- | --- | --- | --- |
| 60 | Raised | 10,560 | 9 | 17 | 54 |
| 60 | Pebbles | 47,598 | 8 | 24 | 63 |
| 300 | Raised | 34,564 | 31 | 136 | 227 |
| 300 | Pebbles | 156,084 | 33 | 104 | 255 |
| 1,000 | Raised | 68,544 | 106 | 404 | 961 |
| 1,000 | Pebbles | 310,116 | 114 | 421 | 1,054 |

## Which step takes it, 3 times slower, in ms

| Cells | Look | Cells, 2D engine | Solid, Rust | Colours | To three.js |
| --- | --- | --- | --- | --- | --- |
| 60 | Raised | 4 | 10 | 2 | 1 |
| 60 | Pebbles | 5 | 14 | 3 | 2 |
| 300 | Raised | 26 | 103 | 4 | 3 |
| 300 | Pebbles | 16 | 78 | 5 | 5 |
| 1,000 | Raised | 57 | 339 | 4 | 4 |
| 1,000 | Pebbles | 59 | 340 | 13 | 9 |

Turning costs 2 to 5 ms for one picture on the graphics card of omni.

## First step taken: points are shared

The first version stored every corner of every triangle on its own. Now triangles share their points, and a direction takes 4 bytes instead of 12.

| Pebbles | Before | After |
| --- | --- | --- |
| Size of the shape, 60 cells | 3.7 MB | 1.0 MB |
| Size of the shape, 300 cells | 11.9 MB | 3.3 MB |
| 300 cells, 3 times slower | 315 ms | 104 ms |
| 1,000 cells, 3 times slower | 733 ms | 421 ms |

## Native Rust on a phone at home

The owner waited many seconds for each change on the phone with native Rust, while WebAssembly was instant. The calculation on omni took 0.05 to 0.1 s for those designs. But every change sent 5 to 10 MB over WiFi, and opened a new connection each time. WebAssembly calculates on the phone and sends nothing.

Now the shape is about a quarter of the size and the connection stays open. The debug page shows the time in Rust, for sending, and on the device, and the server writes it down. Sending can still be felt with many cells. It could be halved again by packing (measured with gzip), which only the debug version would need.

Measured after that on the owner's phone: 0.4 MB still took 7 to 11 s, while the calculation took 6 to 9 ms. The WiFi link to the phone lost 4 % of the packets, the one to omni none. So the way over WiFi was the cause, not Rust. The page uses only WebAssembly now, which sends nothing.

## Pictures for choosing a shape

The owner saw that the 29 pictures under Shape came one by one and slowly, and asked for a comparison before anything changes. Measured on the page as somebody sees it, on omni slowed down 3 times for an average computer and 6 times for a weak phone. Chrome slows down the page, and each worker waits after a job as long as a slower processor would need. The middle of three runs, in seconds. Single runs differ by about a quarter.

| Way | Lotus, computer, in view | all 29 | Giraffe tray, computer, in view | all 29 | Lotus, phone, in view | all 29 |
| --- | --- | --- | --- | --- | --- | --- |
| Before | 4.9 | 18.6 | 1.4 | 4.8 | 5.2 | over 30 |
| Coarser pictures, those in view first, 1 worker | 1.7 | 7.9 | 1.7 | 5.3 | 3.0 | 19.8 |
| The same, 2 workers | 1.1 | 4.9 | 1.4 | 3.0 | 1.9 | 13.2 |
| **The same, 3 workers, chosen** | **1.4** | **3.5** | **1.8** | **3.1** | **2.5** | **10.9** |
| The same, 4 workers | 1.3 | 3.3 | 0.8 | 2.4 | 1.9 | 12.4 |
| The same, 6 workers | 1.2 | 2.7 | not measured | not measured | 3.0 | 11.5 |

- It already ran in WebAssembly, in one worker. About three quarters of the time was the solid in Rust.
- The four numbers of 3 workers for the tray and the phone come from a run a little later than the others. The tray is a light design: its first pictures are not faster than before, only all of them together.
- On the phone, more than 2 workers gain little, because the page itself draws each picture. 6 are worse for the first ones.
- "All 29" means scrolling to the end. Pictures far from the view are not made until somebody scrolls there.
- Finished pictures are kept as long as the design stays the same: opened again, they are there at once.
- The workers for pictures start only when somebody opens such a page. The shape itself still has one worker of its own.

**A mistake found on the way:** a flat piece with raised bars was cut into fine triangles for a climb that was switched off. The first design had 127,568 triangles instead of 10,696, and its file with 150 cells was 11.0 MB instead of 1.1 MB. All 25 library shapes for it took 1.7 s in Rust and now take 0.1 s, without slowing down.

Run it again: `OLD=<checkout> NEW=<checkout> node pics-compare.mjs 3 lotus` and `node pics-steps.mjs 1,3` in `../ready-3d/source/`.

## What follows

The owner decided to stop here: one version for all, until someone feels the need for more. The table is a list for that day.

| Step | State |
| --- | --- |
| Up to 300 cells on an average computer | Under 0.2 s. Nothing to do. The spinner comes after 0.2 s |
| Solid in Rust, many cells | First candidate. Raised and Pebbles cost nearly the same extra time, so it is probably the frame with its many holes. To be checked with a profile. Try a better way of joining the holes before SIMD or several cores |
| Colours in JavaScript | Done by sharing points. At most 13 ms now |
| Skin and Foam | Much heavier, see [processing.md](processing.md). SIMD and several cores are for them |

Not measured: a real average computer, a phone, a weak graphics card.
