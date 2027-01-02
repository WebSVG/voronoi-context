Status: Open

# State

2 January 2027: version B with the tabs of A is on the [GitHub copy](https://websvg.github.io/voronoi/3d/) since `19a3e1c`, for the owner to try. Firebase is unchanged. How it works is in `3d/README.md` of WebSVG/voronoi.

| Part | File in `3d` |
| --- | --- |
| The wall with 611 designs, picture tabs and filters | `wall.js`, `cards.js`, `cards/` |
| What to take from a card, and what is locked | `take.js` |
| The grey functions and their question | `panel.js` |
| Styles as picture cards | `styles.js` |
| A card before it is used, and Form and size with the forms of the same family | `studio.js` |

How the parts go together:

| Case | What happens |
| --- | --- |
| Own flat drawing, only Form and size | The cells go around the form, with the moving picture. The surface starts plain, as an open net or as the form needs it |
| The same with another outline than a rectangle | Cells is grey and ticked. A tap offers the panel |
| An animal or the ball, and something else | Cells and surface come with the form. Colours are free |
| Form and size not ticked, a flat piece and an object | Surface is grey, since the two have different ones |
| A box takes the surface of a vase | Foam and double net become one net, because there is no room behind its wall |

Checked in headless Chrome: `page-test.mjs` on phone and computer size, light and dark. `cards.test.mjs` takes every mix of parts of seven designs and six own ones, and all are closed. Not checked: a real phone, Safari, a print.

Found on the way and fixed: Undo while a shape was still being made, then Redo, brought back an older design. It was so before too.

The style section holds up to 15 actions, over the proposed 12.

The mock-ups:

| File | What it does |
| --- | --- |
| `page/list.js` | The library as data: objects, looks, colours and sliders |
| `page/make.js` | An entry becomes a shape. Turned, flat and foam pieces by the editor, boxes and stands from flat plates of the editor, animals from [the animal sketches](../animal-collection/plan.md) |
| `page/main.js` | The four versions, and one design in 3D |
| `source/stage.mjs` | Puts the page together in `.cache/library-scale`, with the parts of `../voronoi` |
| `source/thumbs.mjs` | Takes all pictures, about 40 seconds. Needs Chrome and ImageMagick |
| `source/cards.mjs` | Takes the pictures of the library in the editor, about 2 minutes in 10 parts |
| `source/page-test.mjs` | Goes through the library, a style, the forms and the flat drawing in the editor |
| `source/test.mjs <part>` | `look`, `wide`, `touch`, `every`, `scroll`, and `slow <version>`. Run `stage.mjs` first |

Tested in headless Chrome at 390 × 780 and 1280 × 800, light and dark, with touches: no errors, no sideways scrolling. One design of each object and each kind of cells opened in 3D. Not tested: a real phone, Safari, printing of boxes, stands and animals.
