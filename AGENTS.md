# Working on the Voronoi editor

Read [README.md](README.md) for the map and [plan.md](plan.md) for the wishes, decisions and open questions.

## Limits set by the owner

- **No editor code yet.** The owner wants full clarity on the change, and on where the code is stored, before work starts. Mock-ups and plans are fine. Code starts when the owner says so.
- **The old editor stays as it is.** Change nothing in `../voronoi`, on its `master` branch, or on the two live addresses. The switch to the new editor needs the owner's approval of its own.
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
5. Files here are the source. The private pages linked in README.md are copies for reading. After a change to the plan, update the page or say that it is behind.
6. Check prices, plugin rules and other tools' features on the web before relying on them. The plan's facts are from December 2026.
7. Before publishing an export format, test the real size in Fusion 360 and Inkscape.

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
- Editor code, once approved: WebSVG/voronoi, as [plan.md](plan.md#where-the-code-lives) describes. The owner approved the way of replacing the old editor, but not the start of the work.
- Scratch files: `.cache/` here, ignored by git.
- Never change `../voronoi` from two threads at once. Use a git worktree for parallel work.
