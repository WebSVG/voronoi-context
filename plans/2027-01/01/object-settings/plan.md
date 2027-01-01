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
| The name of "Object and size" | "Turn 2D into 3D". Each of the four choices shows and says how it does that: give it height, wrap it, or fill a ball with new cells |
| The bend and height of a flat piece on this page | It can be changed here and in the menu. It is the same value, and both places say so. What the relief adds stays grey and says where it comes from |
| After choosing a ready design | It opens on this same page, with two clear buttons: back to all designs, or use it. Nobody has to change anything. The owner was not sure between this and two buttons on every design, so it can still change |
