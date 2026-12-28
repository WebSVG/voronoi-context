# Using plans

One folder per plan: `plans/YYYY-MM/DD/<topic>/`, with the day it was opened.

| File | What it holds |
| --- | --- |
| `plan.md` | Outcome, options, decisions with their state, paths in the code, exit checks |
| `implementation.md` | First line `Status: Open` or `Status: Closed`. Then what was done, with commits, dates and evidence |
| Other files | Mock-ups, pictures or drafts of this plan |

- [open.md](open.md): what is going on, with the next action and who does it. **Start here.**
- [closed.md](closed.md): what was done, with the result.
- [ideas.md](ideas.md): wishes nobody started yet. An idea becomes a plan when the owner picks it.

A small fix that changes no accepted behaviour needs no plan. Run `node tools/check.mjs` before a commit: it compares the indexes with the status lines and checks the links.
