# Measures in the 3D picture

Opened 1 January 2027. [State](implementation.md)

Outcome: whoever changes a size sees in the 3D picture what it changes, with real measures. The owner saw the drawing of mock-up B in [A place for object settings](../object-settings/plan.md) and wants it combined with the 3D picture. Their idea: a cut plane that carries the drawing, and another plane depending on the setting.

The page to try is [Measures in the 3D picture](https://claude.ai/artifact/Sr72Z5NrLgC45snQG1qiYm), private to the owner. Its source is in [page/](page/index.html). `node source/stage.mjs` puts it together in `.cache/measured-3d`, with `test` it also tries all three.

| Example | Idea | Weak point |
| --- | --- | --- |
| 1 On the cut | The object is cut open and the cut always turns to the viewer. The drawing lies on it with a 10 mm grid, all measures and dots to pull | Only half of the object is seen, so there is a switch for the whole |
| 2 Side by side | A flat drawing beside the whole object. A size lights up in both | Each picture gets half the room |
| 3 Plane on demand | The object stays whole. A size brings its own plane, level for a width, upright for the rest, which goes away after a few seconds | Never all measures at once |

Recommended: 1, with the level plane of 3 while a width changes.

What was learned:

- A thin skin or wall needs a magnifier. 1.4 mm on a ball of 70 mm is a few dots on the screen. The magnifier keeps its scale while the thickness changes, or the change would not be seen. Mock-up B did not draw the skin at all.
- The picture must not fit itself to the object while a size changes. Otherwise a taller vase looks narrower instead of taller. It fits itself again afterwards, and only when needed.
- The drawing comes from the formula of the outline, so it follows at once. The cells follow when they are calculated.
- The drawing is an SVG on top of the 3D picture, so text and dots stay sharp and keep their size.

| Decision | State |
| --- | --- |
| Example 1, 2, 3 or a mix | 1, On the cut |
| How drawing and object move | In the same picture, never one before the other. Fewer pictures a second are better than flicker |
| Turning | Free. The cut and its drawing belong to the object and turn with it |
| A size that is badly visible from where the viewer looks | For a moment it gets lines and measures of its own, no more |
| Where it is | On a page of its own, [object settings](../object-settings/plan.md) A, with a button on the 3D picture to come back. The owner did not name the page, so it can still change |
