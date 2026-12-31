# Where the gallery lives

Opened 31 December 2026. [State](implementation.md)

Outcome: people choose shapes, patterns and ready designs in one place, apart from the classic controls, which only adjust the result.

The owner wants a new section for patterns, and choosing "somehow dissociated from classical controls, e.g. not in same sections". The page to choose is [Gallery place concepts](https://claude.ai/artifact/8iGWoKPPcVUAZVuKMDRcC8), private to the owner. Its database holds the answers in `answers`: `place` (`1`, `2` or `3`) and `note`.

| Place | Good | Weak |
| --- | --- | --- |
| 1. A bar with three buttons above the drawing, which open the gallery window | Smallest change | The window covers the drawing. Phones lose one row |
| 2. A switch above the panel: **Choose** shows pictures in three tabs, **Adjust** the classic controls (recommended) | Clearest split. The drawing stays in sight and changes at each tap | One more tap between the two |
| 3. A strip of pictures, always visible | Nothing is hidden | Takes room from the drawing all the time. 36 ready designs are a long strip |

## Decisions

| Question | State |
| --- | --- |
| Gallery apart from the classic sections | Closed, by the owner on 31 December 2026 |
| Which of the three places | Open, on the page |
| Where the colours of a pattern go | Open, after the place |

## Next

Build the chosen place in `../voronoi`: `app/library.js`, `app/sections.js`, `app/main.js`, `app/style.css`, `app/tour.js`, `app/guide.html`.

## Exit checks

- [ ] The owner has chosen.
- [ ] Shapes, patterns and ready designs are no longer opened from a classic section.
- [ ] It works on phone and computer sizes, with controls at the side and below.
- [ ] The owner has tested it on the GitHub copy.
