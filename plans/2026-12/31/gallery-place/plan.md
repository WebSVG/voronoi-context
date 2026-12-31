# Where the gallery lives

Opened 31 December 2026. [State](implementation.md)

Outcome: people choose shapes, patterns and ready designs in one place, apart from the classic controls, which only adjust the result.

The owner wants a new section at the top of the panel, before Size, with Pattern, Shape and Ready designs and a teaser of one line for each. Each opens a full-screen page with pictures, descriptions and uses. The pictures adapt to the design in work.

## Three versions of it

[Choose section concepts](https://claude.ai/artifact/29TXiWRH7bpJnCmRmPhCX8), private to the owner, is a copy of the editor with all three working. Its database holds the choice in `answers/idea` as `v` (`1`, `2` or `3`).

| Idea | Section | Page | Good | Weak |
| --- | --- | --- | --- | --- |
| 1 | Three rows | A wall of cards with all texts. One tap takes the card and closes | Fastest | No large picture before taking it |
| 2 | Three tiles, lower | One large picture with its text and a button, small pictures beside or below | Best look at one item | Texts only one at a time, one more tap |
| 3 | Three rows, folded to one line after use | Your design stays in sight, cards with texts beside or below. Each tap changes it. Tabs to go on to the next kind, then Done or Cancel | Shape and pattern can be mixed in one visit, and it takes no space later | Two more buttons. The cards get less room on a phone |

In all three:

- Pattern shows each pattern on the current shape. Shape shows each shape with the current cells, placed anew.
- **A ready design can't adapt,** because it brings its own shape and pattern. Its teaser and its page say that it replaces everything, and that Undo brings the work back.
- The four simple outlines are also under Shape. Import and Reset all stay in Outline.

## The first three places

Not chosen, but they led to the proposal above. [Gallery place concepts](https://claude.ai/artifact/8iGWoKPPcVUAZVuKMDRcC8), private to the owner.

| Place | Good | Weak |
| --- | --- | --- |
| 1. A bar with three buttons above the drawing, which open the gallery window | Smallest change | The window covers the drawing. Phones lose one row |
| 2. A switch above the panel: **Choose** shows pictures in three tabs, **Adjust** the classic controls | Clearest split. The drawing stays in sight and changes at each tap | One more tap between the two |
| 3. A strip of pictures, always visible | Nothing is hidden | Takes room from the drawing all the time. 36 ready designs are a long strip |

## Decisions

| Question | State |
| --- | --- |
| Gallery apart from the classic sections | Closed, by the owner on 31 December 2026 |
| Place: a section at the top of the panel, with full-screen pages that adapt | Proposed by the owner on 31 December 2026 |
| Page | Closed, by the owner: the wall of cards of idea 1. No side or larger preview, because it makes the examples smaller |
| Small pictures in the section | Closed, by the owner: 3 or 4 for each. Patterns as plain squares, shapes without a pattern |
| Small pictures of Ready designs | Real designs, as before. By Claude, open to change |
| Only cells, only colours | Closed, by the owner: they stay |
| Folding the section after use | Not asked for, so it folds only by a click on its title, as every section |
| Where the colours of a pattern go | Open. They sit in Make |

## Next

The owner tests the GitHub copy and says if it can go on voronoi-editor.web.app.

## Exit checks

- [x] The owner has chosen.
- [x] Shapes, patterns and ready designs are no longer opened from a classic section, and the page fills the screen.
- [x] It works on phone and computer sizes, with controls at the side and below.
- [ ] The owner has tested it on the GitHub copy.
