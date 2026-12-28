# The new editor replaces the old one

Opened 26 December 2026. [Implementation and checks](implementation.md)

Outcome: the usual addresses open the new editor, in the same repository with its stars and links. The classic editor stays online under `/classic/`.

## Decisions

| Decision | State |
| --- | --- |
| Branch `next`, tag `v1-classic`, the old editor under `/classic/` | Closed, by the owner on 26 December 2026 |
| Both editors online side by side first | Closed, by the owner on 26 December 2026 |
| The classic editor stays online for good, linked from the new one | Closed, by the owner on 26 December 2026 |
| The switch on GitHub Pages | Closed, by the owner on 27 December 2026 |
| voronoi-editor.web.app follows and is the main address for search engines | Closed, by the owner on 27 December 2026 |

## Exit checks

- [x] The new editor opens at both addresses, the classic one under `/classic/` on both.
- [x] Links made with the new editor before the switch still work.
- [x] Hidden folders are not on Firebase.
