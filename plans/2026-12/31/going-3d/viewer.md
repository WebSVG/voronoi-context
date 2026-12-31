# Which 3D viewer

Checked on 31 December 2026. Downloads are per week, from npm. Sizes are compressed, as sent to the browser.

**Recommendation: [three.js](https://threejs.org/), behind a thin layer of our own.** Draw with WebGL 2 first, and switch to WebGPU later if it pays. The owner decides.

![Layers of the viewer](diagrams/viewer-layers.svg)

## Who uses what

| Product | Engine | How we know |
| --- | --- | --- |
| [Voronator](https://www.voronator.com/), our nearest neighbour | three.js | Found in the scripts of the page |
| [Kiri:Moto](https://grid.space/kiri/), a slicer in the browser | three.js | Found in the scripts of the page |
| [Online 3D Viewer](https://3dviewer.net/) | three.js | Its package needs it |
| [Zoo](https://app.zoo.dev/), CAD | three.js | Found in the scripts of the page |
| [Paperless Parts](https://medium.com/paperless-parts-tech-blog/geometry-drives-everything-the-origins-of-our-3d-part-viewer-b3c30743f201), quotes for machined parts | three.js | Their own article |
| Speckle and That Open, buildings | three.js | Their packages need it |
| Google's [model-viewer](https://www.npmjs.com/package/@google/model-viewer) | three.js | Its package needs it |
| [Autodesk Viewer](https://aps.autodesk.com/en/docs/viewer/v2/overview/basics), CAD | three.js, at least in version 2 | Old documentation. The current one doesn't say |
| [Bitbybit](https://bitbybit.dev/), CAD by script | three.js, Babylon.js and PlayCanvas | Its page and packages |
| [Sketchfab](https://sketchfab.com/) | osg.js | Found in the scripts of the page |
| JSCAD, CAD by code | regl, a thin layer over WebGL | Its package |
| [Spline](https://spline.design/blog/spline-v2), 3D design | WebGPU first, WebGL as fallback | Their own article. The engine isn't named |
| [Figma](https://www.figma.com/blog/figma-rendering-powered-by-webgpu/), 2D design | Own, in C++ | Their own article |

Not found out: Onshape, Tinkercad, MakerWorld and Printables.

**Why so many choose three.js.** This is my reading, not a survey among them: it is a drawing library, not a game engine, so it fits into any page. It is small, free, and has by far the most add-ons and examples. Those who left it, or never took it, have a team for graphics.

## The candidates

| | three.js | Babylon.js | PlayCanvas | Own, as in the mock-up |
| --- | --- | --- | --- | --- |
| Made for | Any 3D picture on a page | Games and product shows | Games | One object |
| Size | about 210 kB with turning | about 850 kB in one piece, less if built from parts | about 780 kB in one piece, less if built from parts | 2 kB |
| Downloads | 51 million | 0.5 million | 0.2 million | none |
| Licence | MIT | Apache 2.0 | MIT | Ours |
| Without a build step | Yes, as modules | Yes, but only the large file is easy | Yes, the large file | Yes |
| WebGPU | Yes, with WebGL 2 as fallback | Yes | Yes | To write |
| Picking, measuring, free camera | Many add-ons | Built in | Partly built in | To write |
| Change it deeply | Own shaders and own passes | Same | Same | Everything |
| Risk | Changes often, so fix the version | One company leads it | One company leads it | We maintain it all |

Left out: vtk.js is for medicine and science. Cesium is for globes. xeokit is AGPL, which puts conditions on our code. model-viewer only shows finished models. Filament for the web is from August 2024. React Three Fiber needs React.

**Why not the strongest engine?** Babylon.js has more built in: physics, sound, a scene editor. We show one shape with good light, and need none of that. In picture quality both can do the same for one object.

**Why not our own viewer?** It is enough for turning one object, and the mock-ups prove it. Soft shadows, glass, translucent resin, light inside a lamp, picking a cell and freer movement would each be work that three.js has already done.

## How we keep it ours

- Our own layer has few commands: show a shape, turn it, tell which cell is under the finger, take a picture. The rest of the page never calls three.js.
- The calculation gives plain lists of points, triangles, colours and cell numbers. It knows nothing about the viewer. So viewer and calculation can be replaced one by one.
- Two or three files of one fixed version are kept in our repository. No build step, nothing loaded from other sites. Only the 3D page loads them, so the 2D editor stays as quick as today.
- Worth our own effort, because it makes the difference: the look. Light and materials that show what comes out of the printer, a lamp that shines through its cells, and a clean neutral view for professionals.

## Turning, and more freedom later

Start with turning, zoom, and four buttons: front, top, side, reset. three.js brings the turning control. Its settings can later allow shifting the view, and [camera-controls](https://www.npmjs.com/package/camera-controls) (MIT) offers smooth flights to one cell. It would be an option under More, off at first.

## WebGPU

[88 % of users](https://caniuse.com/webgpu) have it, part of them with limits. For drawing one object I expect little gain, which isn't tested. It is more interesting for calculating, see [processing](processing.md#the-graphics-card). Sources disagree on how mature the WebGPU side of three.js is, so WebGL 2 comes first.

## To test before it is final

Tried on 31 December 2026 with `viewer-test/`, in headless Chrome on omni: three.js needs 2.6 to 3.1 ms for one picture of about 250,000 triangles, the viewer of the mock-ups 2.7 to 3.5 ms. three.js looks better, with real soft shadows. So it is in use. Still open: the owner's phone.

Three.js picks flat shading for good when a mesh is first drawn without normals. So the mesh stays hidden until it has a shape.
