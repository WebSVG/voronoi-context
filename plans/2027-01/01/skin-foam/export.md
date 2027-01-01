# Export: a full page that says what is kept

Wish of the owner, 1 January 2027: a full-screen export. It says clearly what is vector, what each format keeps and loses, and shows the resulting object. Triangle formats get a resolution, and the number of triangles follows from it. Mock in [3D menu and export](https://claude.ai/artifact/WWK6mPvjLsUmZfZeUC9m7H), code in [export.js](page/export.js). Facts about the formats: [report](../exact-3d/report.md#who-reads-which-file).

## The owner's choice, 1 January 2027

**The section of version 1, and the full page of version 2.** In the section, every format shows a close-up without colours, with Vector, Triangles or Formulas, and with points and file size where they are known. Each picture, and one common button, opens the full page. There all formats stand side by side with the red and green marks.

Changes to version 2:

- The design file is a column like the others, clearly marked as a custom format of our own.
- The switch between close-up and whole stays. It is what helped most.
- The slider that compares the exact shape with the file is dropped.

### The three versions of the mock

| Version | In the section | Full page | Good | Weak |
| --- | --- | --- | --- | --- |
| 1 One tab per format | Four small pictures of the exported object, with Vector, Triangles or Formulas | A tab for each, with the object, kept and lost, settings | The formats are in sight before the page opens. Room for settings | Two formats are never seen together |
| 2 All next to each other | One button | STEP, 3MF and STL as columns, one resolution for both triangle formats | Best overview | Crowded with a fourth format, and on a phone |
| 3 What is it for? | Print, change in CAD, go on later, something else | The fitting format, and a slider between the exact shape and the file | No knowledge of formats needed, the error is visible | Hides the names of the formats |

## What each format keeps

| | STEP | 3MF | STL | Design, a file of our own |
| --- | --- | --- | --- | --- |
| Shape | Formulas, bent bars as smooth splines | Triangles within the set error | Triangles within the set error | The recipe |
| Size in mm | Yes | Yes | No unit | Yes |
| Changes in CAD | Faces and edges can be picked | Hardly | Hardly | Not readable |
| Colours | Not in our writer yet | In the file. Slicers read them differently | None | Yes |
| Sliders | Lost | Lost | Lost | Kept |

How slicers read the colours of a 3MF comes from forum posts only, for example [Bambu Lab](https://forum.bambulab.com/t/import-with-color/230485). Test it before promising anything.

## Resolution

The setting is the **largest error in mm** between the file and the exact shape. CAD programs call it chord height or deviation. [Markforged](https://markforged.com/resources/blog/how-to-create-high-quality-stl-files-for-3d-prints) starts with 0.1 mm, [Hubs](https://hubs.com/knowledge-base/3d-printing-stl-files-step-step-guide) names 0.001 mm and adds that finer files don't print better. The mock starts at 0.05 mm and goes from 0.5 to 0.005.

It works in the trial for rolled objects. Every side of a triangle that is too far off is halved, in both triangles that share it, so the solid stays closed. Flat places keep large triangles. `error.exe`: 420 mixes of five objects, four surfaces, three seeds and seven errors, all closed, none over the set error. The error is measured on the sides and in the middle of every triangle. The rounding of the corners follows a formula and is not measured.

| Vase, 130 cells | Triangles | STL | 3MF |
| --- | --- | --- | --- |
| 0.2 mm | 13,552 | 0.7 MB | 0.2 MB |
| 0.05 mm | 28,424 | 1.4 MB | 0.4 MB |
| 0.01 mm | 125,212 | 6.3 MB | 1.7 MB |

Measured with [sizes.mjs](source/sizes.mjs). STEP takes about 53 kB and 18 faces for each cell, whatever the resolution: 8 MB for 150 cells. 3MF takes about 14 bytes for each triangle.

## Not real in the mock

- Nothing is saved.
- STEP shows a very fine mesh with the rims of the faces. Sizes of STEP and 3MF are estimates from the numbers above.
- STEP is offered only for the open net. Pebbles, raised bars and hollows have no STEP yet.
- Depth, ball and own model still run on the old grid, so the export does not offer them.
- The design file does not exist yet. Its format is a question of [Exact shapes in 3D](../exact-3d/plan.md).
