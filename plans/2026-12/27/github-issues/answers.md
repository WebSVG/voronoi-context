# Answers for the GitHub issues

Posted on 27 December 2026 with the owner's approval. Issues 33, 31, 14, 36, 22 and 27 are closed.

## 33: Color does not export

There is a new version of the editor, and it exports the colours: https://voronoi-editor.web.app/

Under "Make", choose "Pieces", pick one colour or "Randomize colours", then "Save SVG". Every cell is saved as its own path with the colour you see on the screen.

- The export writes the colour of each piece: [engine/export.js, line 13](https://github.com/WebSVG/voronoi/blob/b3a5f43a9ce1c3acff10470c3eb07d6a4866cd15/engine/export.js#L13)
- The screen and the file use the same colours: [app/main.js, line 172](https://github.com/WebSVG/voronoi/blob/b3a5f43a9ce1c3acff10470c3eb07d6a4866cd15/app/main.js#L172)
- Test: [engine/test/files.test.js, line 69](https://github.com/WebSVG/voronoi/blob/b3a5f43a9ce1c3acff10470c3eb07d6a4866cd15/engine/test/files.test.js#L69)

DXF files contain the shapes without colours. The previous version stays available at https://voronoi-editor.web.app/classic/ and is unchanged.

Thanks for reporting it! I'm closing this, please reopen it if something is missing for your use in Unreal Engine.

## 31: SVG path shaped area import error

The new version of the editor no longer needs a single path at the top level: https://voronoi-editor.web.app/

It reads layers, groups, moved or scaled shapes, several paths, and basic shapes such as rectangles and circles. A shape inside another one becomes a hole. Choose "Import" under "Outline", or drop the file on the page.

- The import: [engine/svg-import.js, lines 77 to 116](https://github.com/WebSVG/voronoi/blob/b3a5f43a9ce1c3acff10470c3eb07d6a4866cd15/engine/svg-import.js#L77-L116)
- Shapes inside others become holes: [engine/svg-import.js, line 119](https://github.com/WebSVG/voronoi/blob/b3a5f43a9ce1c3acff10470c3eb07d6a4866cd15/engine/svg-import.js#L119)
- File tested with, a layer and a group as Inkscape writes them: [inkscape-layers.svg](https://github.com/WebSVG/voronoi/blob/b3a5f43a9ce1c3acff10470c3eb07d6a4866cd15/engine/test/data/inkscape-layers.svg)
- Tests: [engine/test/files.test.js, line 62](https://github.com/WebSVG/voronoi/blob/b3a5f43a9ce1c3acff10470c3eb07d6a4866cd15/engine/test/files.test.js#L62), and the sample files of the classic editor, such as [giraffe.svg](https://github.com/WebSVG/voronoi/blob/b3a5f43a9ce1c3acff10470c3eb07d6a4866cd15/classic/data/giraffe.svg)

Text has to be converted to paths first, and the editor says so. I'm closing this. If a file still fails, please attach it here.

## 14: White page using Firefox and not Chrome

I tested the new version of the editor with today's Firefox (27 December 2026), and it works well: https://voronoi-editor.web.app/

I'm closing this. If you still see a white page there, please reopen it with your Firefox version and operating system.

## 36: "only one file allowed" on Linux + Firefox/Chrome

The new version of the editor now explains it when the browser passes on no file, and points to the Import button, which works without drag and drop: https://voronoi-editor.web.app/

The change: [app/main.js, line 166](https://github.com/WebSVG/voronoi/blob/b3a5f43a9ce1c3acff10470c3eb07d6a4866cd15/app/main.js#L166). It is tested with simulated drops, not on Wayland itself.

Thanks @janjan for finding the cause and for the suggestion. I'm closing this.

## 22: feature requests: mouseover preview for the 'add' function, undo/redo

Both are in the new version of the editor: https://voronoi-editor.web.app/

With "Add", the new cell appears in blue under the mouse before you click, and a click adds exactly that cell. Undo and Redo are above the drawing, or Ctrl+Z.

Thanks to raminrahni for the idea! I'm closing this.

## 27: Add offset from shape edges

All of this is now in the new version of the editor: https://voronoi-editor.web.app/

- **Complex shapes:** import an SVG with several paths. A shape inside another one becomes a hole.
- **Offset from the edge:** "Outer rim" sets the distance to the outline and to the holes, in mm or inches.
- **Minimum radius for milling:** "Tool diameter" makes sure that no corner of a cell is tighter than your tool. Cells it does not fit in are left out.
- **DXF:** "Save DXF" writes the real size in mm, with true arcs.

One limit: the outline itself is not changed, so check the inward corners of your own shape.

How the corners are calculated: [engine/corners.js](https://github.com/WebSVG/voronoi/blob/404b75f/engine/corners.js), with [tests](https://github.com/WebSVG/voronoi/blob/404b75f/engine/test/corners.test.js).

Thanks @yves-chevallier for the clear list and the pictures! I'm closing this. If a shape does not work, please attach it here.
