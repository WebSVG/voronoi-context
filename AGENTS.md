# Working on the Voronoi editor

Read [README.md](README.md) for the map, [WORKFLOW.md](WORKFLOW.md) for the steps and [specification/spec.md](specification/spec.md) for what is accepted. Then pick up the work in [plans/open.md](plans/open.md).

## Limits set by the owner

- **Editor code goes on the branch `next` first.** The owner approved the start on 26 December 2026. Code lives in `engine/`, `app/` and the root `index.html`. See [Putting a version online](WORKFLOW.md#putting-a-version-online).
- **The classic editor stays as it is,** in `classic/`. The owner approved the switch on GitHub Pages on 27 December 2026. The Firebase site followed the same day. **Every upload to Firebase needs a new approval,** after the owner tested the version on the GitHub copy.
- **Editor first, plugins later.** Plugins are low priority. Other tools such as FreeCAD come before Fusion 360, which is pending.
- **Simple web app.** It opens right away. Every function is reachable, but rare ones stay out of the standard flow. Frontend only. A backend or a login needs a reason the owner accepts.
- **Free, no ads.**
- **Nothing is posted in the owner's name** without approval: no replies in issues or discussions, no message to other maintainers.

## Way of working

Follow [WORKFLOW.md](WORKFLOW.md). In short:

- Work on one question or one change at a time. Offer two or three options with a recommendation when the choice is the owner's.
- Save every decision, wish and result here in the same turn, then commit and push. The repository is public.
- A new user story or request goes to [research/user-stories.md](research/user-stories.md) with its public link.
- Check prices, plugin rules and other tools' features on the web before relying on them. The facts here are from December 2026.
- Before publishing a new export format, test the real size in a CAD program.

## Independent of machine and agent

Rule of the owner, 2026-12-26. Any computer and any AI agent must be able to continue the work from a fresh clone.

- Knowledge, decisions and the way of working are Markdown files on GitHub. Large originals, such as photos and measurements, are in Google Drive. A chat, an agent's own memory or a single computer is never the only place.
- Merge what an agent learns into this repository's own documentation and knowledge, in the same change. Do not keep it in separate memory files of an agent. They are hard to maintain, and other computers and agents do not see them.
- Rules go into `AGENTS.md` or a file it links to. A file for one tool, such as `CLAUDE.md`, only points there.
- Use paths relative to the repository or the development folder, not the path of one computer.
- Only disposable, generated test files stay uncommitted, in `.cache/`.
- The private notes below stay out of git. They are kept in the owner's private Google Drive folder `Projects/voronoi`.

## Private material

`private/` holds names from emails and visitor figures. Never commit, publish or quote it. Thank-you emails and offers of money may be mentioned in general, without names. Photos in GitHub comments belong to their makers, so ask before reusing them.

## Where files go

| What | Where |
| --- | --- |
| Work that is going on, done or thought of | [plans/](plans/README.md) |
| What the editor does and must stay | [specification/](specification/spec.md) |
| Users, competitors, growth | [research/](research/user-stories.md) |
| Editor code | WebSVG/voronoi, branch `next`, see [architecture.md](specification/architecture.md) |
| Scratch files | `.cache/` here, ignored by git |

Never change `../voronoi` from two threads at once. Use a git worktree for parallel work.
