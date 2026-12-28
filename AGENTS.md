# Working on the Voronoi editor

Read [README.md](README.md) for the map and [plan.md](plan.md) for the wishes, decisions and open questions.

## Limits set by the owner

- **Editor code goes on the branch `next` first.** The owner approved the start on 26 December 2026. Code lives in `engine/`, `app/` and the root `index.html`. See [Putting a version online](#putting-a-version-online).
- **The classic editor stays as it is,** in `classic/`. The owner approved the switch on GitHub Pages on 27 December 2026. The Firebase site followed the same day. **Every upload to Firebase needs a new approval,** after the owner tested the version on the GitHub copy.
- **Editor first, plugins later.** Plugins are low priority. Other tools such as FreeCAD come before Fusion 360, which is pending.
- **Simple web app.** It opens right away. Every function is reachable, but rare ones stay out of the standard flow. Frontend only. A backend or a login needs a reason the owner accepts.
- **Free, no ads.**
- **Nothing is posted in the owner's name** without approval: no replies in issues or discussions, no message to other maintainers.

## Way of working

1. Work on one question or one change at a time. Show something to look at, such as a mock-up, before a decision about the interface.
2. Offer two or three options with a recommendation when the choice is the owner's. Continue with whatever doesn't depend on it.
3. Write the result here in the same turn. Threads and chats are not a record:
   - A decision goes under "Decided" in plan.md with its date, and leaves "Still open".
   - A new wish goes under what the owner asked for.
   - A new user story or request goes to user-stories.md with its public link.
4. Commit each finished step in this repository. Then push it. The repository is public.
5. Files here are the source. The private pages linked in README.md are old copies from December 2026 and aren't updated any more.
6. Check prices, plugin rules and other tools' features on the web before relying on them. The plan's facts are from December 2026.
7. Before publishing an export format, test the real size in Fusion 360 and Inkscape.

## Putting a version online

1. Run `node --test` in `../voronoi/engine`. All tests must pass.
2. Raise the number in `?v=2` in `index.html` and `app/guide.html` when `style.css`, `main.js` or `theme.js` changed. Otherwise a browser may mix the new page with old files.
3. Commit on `next`, then `git push origin next next:master`. GitHub Pages shows it at <https://websvg.github.io/voronoi/> after about a minute. Browsers may keep the old files for 10 minutes.
4. Ask the owner to test it there, and wait for the OK for Firebase.
5. After the OK, from a clean `next` that equals `master`: `npx firebase-tools deploy --only hosting --project voronoi-editor`. It can take over 2 minutes. Don't change files while it runs. A new computer needs `npx firebase-tools login` first, which the owner does.
6. Check <https://voronoi-editor.web.app/>: `/.git/config` gives 404, `/classic/` and `/app/guide.html` give 200, and the files are the same as the local ones.

`google55d183abe8d7d54b.html` in the root proves to Google that the site is the owner's. Keep it.

## Testing in a browser

- Look at every change in both modes (controls at the side and below), in the light and dark theme, on a simulated phone (390 × 844), in the guide inside the editor and on the guide page.
- The top bar stays one row from 320 to 1280 pixels wide. Only 568 × 320 wraps.
- A hidden browser window draws slowly or not at all. Set `window.requestAnimationFrame = f => setTimeout(f, 0)` in the test page.
- The browser keeps modules. Fetch a changed file with `{cache: 'reload'}`, then reload the page.
- The editor remembers the last design and the theme in the browser. **Start over** under **More** resets the design.
- After a change to the engine, run `node make.mjs` in `../voronoi/app/guide` when the pictures of the guides should change too.

## Independent of machine and agent

Rule of the owner, 2026-12-26. Any computer and any AI agent must be able to continue the work from a fresh clone.

- Knowledge, decisions and the way of working are Markdown files on GitHub. Large originals, such as photos and measurements, are in Google Drive. A chat, an agent's own memory or a single computer is never the only place.
- Rules go into `AGENTS.md` or a file it links to. A file for one tool, such as `CLAUDE.md`, only points there.
- Use paths relative to the repository or the development folder, not the path of one computer.
- Only disposable, generated test files stay uncommitted, in `.cache/`.
- The private notes below stay out of git. They are kept in the owner's private Google Drive folder `Projects/voronoi`.

## Private material

`private/` holds names from emails and visitor figures. Never commit, publish or quote it. Thank-you emails and offers of money may be mentioned in general, without names. Photos in GitHub comments belong to their makers, so ask before reusing them.

## Where files go

- Knowledge, plans and mock-ups: this folder.
- Editor code: WebSVG/voronoi, branch `next`, as [plan.md](plan.md#where-the-code-lives) describes.
- Scratch files: `.cache/` here, ignored by git.
- Never change `../voronoi` from two threads at once. Use a git worktree for parallel work.
