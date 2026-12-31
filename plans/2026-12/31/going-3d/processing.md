# Heavy calculation: progress, WebAssembly, server

Measured on 31 December 2026 on the owner's laptop omni (Intel Core Ultra 7 258V, 8 cores).

**Recommendation, in this order:**

1. Move the work off the page into workers, with progress and a stop button.
2. Write the heavy step better in JavaScript. That alone is about 4.5 times faster.
3. Move that step to WebAssembly with SIMD, in Rust. Another 3 times.
4. No server now. The same Rust code can run on one later.

The owner decides on 3 and 4.

## Where the time goes today

**2D editor.** Fine on this laptop:

| Work | Full speed | Slowed down 4 times, a rough stand-in for a phone |
| --- | --- | --- |
| One step of "How many", 60 to 300 cells | 7 to 22 ms | 32 to 59 ms |
| One step of the bar width, 300 cells | 13 to 21 ms | 59 to 90 ms |
| Typing 1,000 cells | 37 ms | 154 ms |
| Relaxation 50 with 1,000 cells, calculation only | 200 ms | not measured |

So the slowness that users feel wasn't reproduced. Not measured: opening the page, the full-screen gallery, imported outlines, a real phone. **All 2D work runs on the page itself,** so when it is slow, the page freezes and can't even show a spinner.

**3D mock-ups**, 110 steps: 0.2 to 2.4 s, and 8.4 s for the heart of bubbles. Of that time, 84 % goes into the field, which is mostly the distance from each grid point to its nearest cells. The colours take 10 %, the rest 6 %.

## What WebAssembly brings

![Speed of the heavy step](diagrams/speed.svg)

| Same work, same result | 90 cells, 120 steps | 300 cells, 200 steps | Against the mock |
| --- | --- | --- | --- |
| JavaScript, as in the mock | 550 ms | 4,189 ms | 1 |
| Better JavaScript | 125 ms | 919 ms | 4.5 times faster |
| WebAssembly | 91 ms | 643 ms | 6 times |
| WebAssembly with SIMD | 44 ms | 267 ms | 12 to 16 times |
| … on 4 workers | 21 ms | 133 ms | 27 to 32 times |
| … on 8 workers | 14 ms | 79 ms | 39 to 53 times |

SIMD means that one instruction calculates several numbers at once. [97 % of users](https://caniuse.com/wasm-simd) have it. Chrome gave nearly the same times as Node. Slowed down 4 times, SIMD took 198 ms where the mock took 2,129 ms.

- **Yes, it pays, for this step.** WebAssembly without SIMD gains little over good JavaScript.
- **These are times of one step, not of the whole shape.** If only the field gets faster, the other 16 % remain, so a shape can become at most about 6 times faster. Colours and surface have to follow into the workers.
- The distance to the shape itself, such as the lamp, wasn't part of the test.
- The workers send finished blocks back to the page. That needs no special server settings, so it works on GitHub Pages too.
- For the 2D editor, WebAssembly isn't needed. A worker is enough.

## Always show what happens

![What the user sees](diagrams/waiting.svg)

- Progress is real, because the grid is calculated in blocks: 40 of 64 blocks are 62 %. No bar that only pretends.
- A rough shape appears first and gets finer. The user can turn it all the time.
- A new slider move stops the old work. Nobody waits for a shape they no longer want.
- The same rules fit the 2D editor, once its calculation is in a worker.

## Which language

| | Rust | C++ | AssemblyScript | Zig |
| --- | --- | --- | --- | --- |
| Browser and server from one code | Yes | Yes | Browser. A server only through a WebAssembly runner | Yes |
| Speed | Same class | Same class | A bit behind, no strong compiler | Same class |
| Safe with memory, so broken files don't crash it | Best | Needs great care | Good | Fair |
| Tools | One installer, tests and packages built in | Emscripten plus a build system | Only npm | Young, still changes |
| Libraries for shapes | Growing, such as [fidget](https://github.com/mkeeter/fidget), which calls itself experimental | Most, such as [Manifold](https://github.com/elalish/manifold) | Hardly any | Few |
| Who uses it on the web | Many newer tools | Figma, the ones with old C++ code | Few | Few |

The table is a judgement from documentation. Only hand-written WebAssembly was measured, and no compiler is installed on omni.

**Rust.** We have no old C++ code to bring along, imported STL files are often broken, and one tool does everything. **Two reasons for C++ fall away:** Manifold is already offered as WebAssembly, so we can use it from any language, and Voro++ isn't needed for the grid method.

The finished WebAssembly file goes into the repository. Then the site still has no build step, and only who changes the core needs Rust. The JavaScript version stays as a fallback and as the test that both give the same result.

## Server and browser from one code

![One core, two places](diagrams/one-core.svg)

The direction is right as an option, not as a start:

- **The way costs more than the work.** A fine shape has about 250,000 triangles, which is 12.5 MB as an STL. At 20 Mbit/s that is 5 s, for something the browser should calculate in about a second once it is improved. Packed it would be smaller. This is arithmetic and an estimate, not a test.
- "Your model never leaves your computer" is an advantage over Voronator, which uploads it.
- A server costs money and care, and the editor has neither backend nor login today.

A server becomes useful for very large jobs, such as fine foam in a large imported model, for other programs that ask for shapes, and for phones that run out of memory. Then the same Rust code is built as a program. Cloudflare Workers allow [128 MB and 10 ms of calculation](https://developers.cloudflare.com/workers/platform/limits/) for free, too little for this. Google's Cloud Run would fit better.

**Keep the option open now:** the core takes one recipe, a small text of settings, and gives back a shape. It never touches the page.

## The graphics card

WebGPU did the step for 90 cells in 11 ms at 120 steps, and in 67 ms at 240 steps, with the result read back. That is quicker than one SIMD worker. [88 % of users](https://caniuse.com/webgpu) have WebGPU, so it can only be an extra beside WebAssembly. It is a third version to maintain, so not now.

## Run it again

In `source/`: `node measure-2d.mjs`, `node profile-3d.mjs 110`, `node bench.mjs 200 300`, `node browser.mjs`. The WebAssembly is written by `kernel.mjs` itself, so nothing has to be installed.
