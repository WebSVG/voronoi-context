# Open issues, sorted

As of 27 December 2026: 7 of 31 [issues and pull requests](https://github.com/WebSVG/voronoi/issues) are open. All were written about the classic editor. "Checked" means tried with the engine of the new editor. The recommendation goes from 1 (leave it) to 5 (do it first).

| Issue | Wish | New editor today | Effort | Impact | Recommendation |
| --- | --- | --- | --- | --- | --- |
| [33](https://github.com/WebSVG/voronoi/issues/33) | Colours in the exported file | Solved. Checked: 60 of 60 cells keep their colour in the SVG | None | Medium | 5: answer and close |
| [31](https://github.com/WebSVG/voronoi/issues/31) | Import SVG files with layers | Solved. Checked with a file with layers, groups and a moved shape | None | High | 5: answer and close |
| [22](https://github.com/WebSVG/voronoi/issues/22) | Preview before adding a cell, undo and redo | Undo and redo exist. The preview is missing | Small | High | 5: build first |
| [36](https://github.com/WebSVG/voronoi/issues/36) | Clear message when dropping a file fails (Linux with Wayland) | The Import button works without dropping. A failed drop says nothing | Very small | Low | 4: do it along the way |
| [27](https://github.com/WebSVG/voronoi/issues/27) | Shapes with holes, distance to the edge, smallest corner radius for milling, DXF | Holes (checked), outer rim and DXF exist. The radius is missing: Roundness is a percentage, not mm | Medium | High for CNC | 4: build second |
| [14](https://github.com/WebSVG/voronoi/issues/14) | White page in Firefox | Not tested in Firefox | Very small, a test | High if it still fails | 4: test, then close or fix |
| [29](https://github.com/WebSVG/voronoi/issues/29) | Text inside each cell | Missing | Medium for numbers, large for free text, because CAD needs outlines instead of fonts | Low to medium, one request | 2: later, numbers first |

Answers and closing on GitHub need the owner's approval, as nothing is posted in the owner's name without it.

## Decisions of 27 December 2026

- **33, 31, 14, 36:** answered and closed. The answers are in [issue-answers.md](issue-answers.md). The owner tested the new editor in a Firefox downloaded that day.
- **36, the fix:** a drop without a file now shows a message. Online on both sites.
- **22:** the preview is always on in Add mode, as the owner decided. The new cell shows in blue under the mouse, and a click adds exactly that. No extra setting, nothing on touch screens. Online on both sites. The issue is still open: the answer needs the owner's approval.
- **29:** deferred, not excluded. It is more for other editors. Write nothing on the issue.
- **27:** next, the smallest corner radius in mm for milling.
