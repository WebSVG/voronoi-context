Status: Closed

Closed 27 December 2026.

1. **Build beside it.** Done on the branch `next`.
2. **Put it online beside the old one.** Done on 26 December 2026 with the owner's approval: `next` (b7da1c6) went into `master`. It only added the folders `app/` and `engine/`. The new editor is at https://websvg.github.io/voronoi/app/, and the old one is unchanged at the usual address. The owner tests both there. The new editor links to the old one.
3. **Link both ways.** Done on 27 December 2026: each editor links to the other.
4. **Switch.** Done on GitHub Pages on 27 December 2026 with the owner's approval. The tag `v1-classic` marks the last state before the new editor. The old editor is in `classic/` with its pages, code, sample files and guide. `media/` stays in place, because other pages may show its pictures. The page of the new editor is `index.html` in the root folder. `app/` leads there and keeps the design of a shared link.
5. **Go back if needed.** Reverting the switch brings the old page back to the usual address.

The Firebase site followed on 27 December 2026 with the owner's approval. https://voronoi-editor.web.app/ is the main address for search engines, because most visitors from Google land there. Both sites name it as the original (`rel=canonical`).

GitHub Pages updates by itself after a push to `master`. The Firebase site needs an upload of its own, from a clean `master` in `../voronoi`: `npx firebase-tools deploy --only hosting --project voronoi-editor`. The steps are in [WORKFLOW.md](../../../../WORKFLOW.md#putting-a-version-online). After an upload, check that `/.git/config` gives 404: the first upload took the hidden folder with it for a few minutes. It held nothing that isn't public on GitHub, and `firebase.json` now leaves hidden folders out.

The first upload to Firebase took the hidden folder `.git` with it for a few minutes. It held nothing that isn't public on GitHub, and `firebase.json` leaves hidden folders out since `96b21c5`.

The user guide of the old editor was the README of the repository. It moved to `classic/README.md`, and the README describes the new editor.
