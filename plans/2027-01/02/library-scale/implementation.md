Status: Open

# State

2 January 2027: version B with the tabs of A is built, and **not online**. It is a local commit on the branch `library` of WebSVG/voronoi, in the worktree `voronoi-library` on omni, not pushed. The owner wants to see the navigation first.

Built there: the library with 611 designs and a picture of each, styles as picture cards, the page Form and size with the forms of the same family, and Turn 2D into 3D with flat piece, vase, lamp shade and ball. How it works is in its `3d/README.md`.

Still different from the plan that the owner is looking at: Turn 2D into 3D offers the ball, and it wraps any outline without asking. "Only its form" on a card wraps a flat drawing too, so the same rule has to hold there.

After the yes: change that, let `live-test.mjs` open the lotus from the new library, run `node tools/version.mjs`, merge `origin/next`, push `next` and `master`. Then update the specification, the menu model and the README of `3d`. A style section holds up to 15 actions, over the proposed 12.

Checked: `page-test.mjs` on phone and computer size, light and dark, and the tests in `engine` and `core/tests`, without `shapes.test.mjs`, because the core did not change.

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
