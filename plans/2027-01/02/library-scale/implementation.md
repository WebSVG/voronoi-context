Status: Open

# State

2 January 2027: the four mock-ups wait for the owner. Nothing in the editor.

| File | What it does |
| --- | --- |
| `page/list.js` | The library as data: objects, looks, colours and sliders |
| `page/make.js` | An entry becomes a shape. Turned, flat and foam pieces by the editor, boxes and stands from flat plates of the editor, animals from [the animal sketches](../animal-collection/plan.md) |
| `page/main.js` | The four versions, and one design in 3D |
| `source/stage.mjs` | Puts the page together in `.cache/library-scale`, with the parts of `../voronoi` |
| `source/thumbs.mjs` | Takes all pictures, about 40 seconds. Needs Chrome and ImageMagick |
| `source/test.mjs <part>` | `look`, `wide`, `touch`, `every`, `scroll`, and `slow <version>`. Run `stage.mjs` first |

Tested in headless Chrome at 390 × 780 and 1280 × 800, light and dark, with touches: no errors, no sideways scrolling. One design of each object and each kind of cells opened in 3D. Not tested: a real phone, Safari, printing of boxes, stands and animals.
