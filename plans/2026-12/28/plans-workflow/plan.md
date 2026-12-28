# Plans in their own folders

Opened 28 December 2026. [Implementation](implementation.md)

The owner asked for a better managed agentic workflow, like the other context repositories, for example with a plans folder and many plans, and for a project that can continue from GitHub alone.

Taken over from [electro-context](https://github.com/VectorMind/electro-context) and [home-console](https://github.com/HomeSmartMesh/home-console): one folder per plan under `plans/YYYY-MM/DD/<topic>/`, `plan.md` and `implementation.md` with a status line, an open and a closed index with the next action, and a specification for what holds across plans. Taken over from the website: a script that checks the index against the status.

Different here on purpose:

- Ideas that nobody picked yet are one table in [ideas.md](../../../ideas.md), not empty plans.
- Planning edits are committed and pushed right away, because the owner wants every decision on GitHub in the same turn.
- The code is in another repository, so each plan names the paths it changes there.

## Exit checks

- [x] Every wish, decision and fact of the old `plan.md` has a place.
- [x] The script finds no broken link and no plan in the wrong index.
