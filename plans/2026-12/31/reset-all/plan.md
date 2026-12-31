# One button to reset everything

Opened 31 December 2026. [State](implementation.md)

Outcome: after any design, one click under Outline brings back the first outline and all first settings.

## Decisions

| Decision | State |
| --- | --- |
| A reset for the outline and all settings | Closed, asked for by the owner on 31 December 2026 |
| The button **Reset all** stands beside Import under Outline. **Start over** under More did the same and is gone, so there is one place | Claude's choice, the owner tests it |
| The unit (mm, cm, inch) stays, because it belongs to the person and not to the design. Undo brings the old design back | Claude's choice |

Paths in `../voronoi`: `app/sections.js`, `app/main.js`, `app/style.css`, `app/tour.js`, `app/guide.html`, `index.html`.

## Exit checks

- [x] After a library design with other settings, one click gives the same design as a first visit.
- [x] Undo brings the design back.
- [ ] The owner has tested it on the GitHub copy.
- [ ] Online on voronoi-editor.web.app, after the owner's OK.
