# Way of working

```text
idea -> plan -> build on next -> test -> GitHub copy -> owner's OK -> Firebase -> close
```

1. **Pick.** Start from [plans/open.md](plans/open.md). A new wish goes to [plans/ideas.md](plans/ideas.md), unless the owner wants it now.
2. **Plan.** Open a folder as [plans/README.md](plans/README.md) describes and list it in the open index. Write the outcome, the options with a recommendation, the paths that change in `../voronoi`, and exit checks that can be seen. Show something to look at, such as a mock-up, before a decision about the interface.
3. **Decide.** What the owner decides goes into the plan with its state, and into [owner-words.md](owner-words.md) word for word. Continue with whatever doesn't depend on an open decision.
4. **Build** in `../voronoi` on the branch `next`. If the accepted behaviour changes, change [specification/spec.md](specification/spec.md) too.
5. **Verify.** Write what was tested, how and when into `implementation.md`. Say what was not tested.
6. **Put it online,** first on the GitHub copy, then on Firebase after the owner's OK.
7. **Close.** Set `Status: Closed`, move the line to [plans/closed.md](plans/closed.md) with the result, and check that lasting decisions are in the specification.

A small fix that changes no accepted behaviour needs no plan.

After each step run `node tools/check.mjs`, commit here and push. Threads and chats are not a record.

## Putting a version online

1. Run `node --test` in `../voronoi/engine`. All tests must pass.
2. Run `node tools/version.mjs` in `../voronoi` after the last change, before the commit. It gives both pages a new version, and `app/load.js` then fetches all files again. Without it a browser mixes new files with old ones for 10 minutes, and the page can stay empty. That happened to the owner on 1 January 2027. `theme.js?v=` in `app/guide.html` is still raised by hand.
   After a change in `core/`, run `node core/build.mjs` and `node --test core/tests/shapes.test.mjs core/tests/objects.test.mjs`, and commit `3d/core.wasm` with it. `shapes.test.mjs` needs about a quarter of an hour. It is much quicker in parts at the same time, with `--test-name-pattern=", raised: all mixes"` and the same for the other reliefs.
3. Commit on `next`, then `git push origin next next:master`. GitHub Pages shows it at <https://websvg.github.io/voronoi/> after about a minute.
   The owner wants this copy to follow every experiment, 1 January 2027. Say on the page what is a trial.
4. Ask the owner to test it there, and wait for the OK for Firebase.
5. After the OK, from a clean `next` that equals `master`: `npx firebase-tools deploy --only hosting --project voronoi-editor`. It can take over 2 minutes. Don't change files while it runs. A new computer needs `npx firebase-tools login` first, which the owner does.
6. Check <https://voronoi-editor.web.app/>: `/.git/config` gives 404, `/classic/` and `/app/guide.html` give 200, and the files are the same as the local ones. Then `node plans/2026-12/31/ready-3d/source/live-test.mjs https://voronoi-editor.web.app/ .cache` goes through 2D and 3D. The first visit after an upload can take 3 seconds. Browsers keep pictures for an hour.
   For a returning visitor, run `plans/2026-12/31/ready-3d/source/returning-visitor.mjs` once before and once after the upload. On 1 January 2027 it found that Firebase lets browsers keep a folder address such as `/3d/` for an hour, because the rule for `*.html` does not cover it. Who had opened 3D in the hour before the upload got the old page with new files and an empty picture, until a reload. So every such address needs its own entry in `firebase.json`. `/3d/` and `/classic/` have one since that evening.

`google55d183abe8d7d54b.html` in the root proves to Google that the site is the owner's. Keep it.

## Debugging 3D with native Rust

In `../voronoi/core`: `cargo run --bin dev`, then open <http://localhost:8080/3d/>. The page always runs WebAssembly. The native core answers at `/core`, and `node --test core/tests/native.test.mjs` compares the two while the server runs.

## Testing in a browser

- Look at every change in both modes (controls at the side and below), in the light and dark theme, on a simulated phone (390 × 844), in the guide inside the editor and on the guide page.
- The top bar stays one row from 320 to 1280 pixels wide. Only low windows of about 560 to 610 pixels wrap. `plans/2026-12/31/going-3d/source/bar-test.mjs` measures it.
- A hidden browser window draws slowly or not at all. Set `window.requestAnimationFrame = f => setTimeout(f, 0)` in the test page.
- After a change of the 3D page, `plans/2027-01/01/skin-foam/source/page-test.mjs <width> <height>` presses every choice, moves every slider and saves every format.
- The browser keeps modules. Fetch a changed file with `{cache: 'reload'}`, then reload the page.
- The editor remembers the last design and the theme in the browser. **Reset all** under **Outline** resets the design.
- After a change to the engine, run `node make.mjs` in `../voronoi/app/guide` when the pictures of the guides should change too.
