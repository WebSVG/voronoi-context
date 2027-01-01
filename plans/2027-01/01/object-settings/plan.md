# A place for object settings

Opened 1 January 2027. [State](implementation.md)

Outcome: choosing an object and changing its sizes has a place of its own, apart from the other settings. The owner asked for three mock-ups first, and for how an object is edited again later. Until the choice, the page stays as it is.

The page to try is [A place for object settings](https://claude.ai/artifact/FaPragiyGH8Nwve1Ye44Gk), private to the owner. Its source is in [page/](page/index.html). It runs on the real calculation of the editor. `node source/stage.mjs` puts it together in `.cache/object-settings`, with `test` it also tries all three.

| Mock-up | Choose and change | Edit again later |
| --- | --- | --- |
| A Split page, the owner's idea | All objects on the full page. Choosing one splits it: objects, live picture, sliders | Object in the menu opens the page already split |
| B Drawing | All objects on the full page, then the form alone as a drawing with handles and sliders. Cells come after Done | A button on the picture with the name and the size |
| C Own menu | The menu turns into the menu of the object. The picture stays | Tap the object, or Object in the menu |

All three have Done and Cancel. Recommended: A with the button from B.

| Decision | State |
| --- | --- |
| A, B, C or a mix | A is built, with the button of B and the [drawing on the cut](../measured-3d/plan.md). The owner chose the drawing. The page around it is their idea and was recommended, but they did not pick it in words |
| The name of "Object and size" | Open, words first. The four choices are ways to turn the 2D design into 3D, not other designs. After a ready design it is unclear why there is still a choice |
| The bend and height of a flat piece on this page | Open, to be discussed. The page shows the total height, which comes from Form, Highest place and Surface, and has no control for it. The owner thought of highlighting it or greying it out |
| After choosing a ready design | Open, to be discussed. Nothing tells the user that it can be changed. The owner thought of leading everybody through the settings as a step, and is not sure that it helps |
