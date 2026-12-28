# Plugins for other tools

Opened 26 December 2026. [State](implementation.md)

Outcome: the pattern engine works inside a tool that makers already use. The owner gave plugins a low priority. They start after the editor, and only when the owner says so. The facts are from December 2026, so check them again first.

## Order

Plugins are low priority. Other tools come before Fusion 360, for example FreeCAD, which has not been researched yet. The exact order is open.

| Tool | What exists already | How ours would fit | Proposal |
| --- | --- | --- | --- |
| Fusion 360 | A [free add-in](https://github.com/hanskellner/Fusion360Voronoi) and a [paid one at $4.99 a month](https://marketplace.autodesk.com/apps/21f84e77-56fb-4bb0-849e-79830b183ccd) | The free add-in already shows its editor as a panel inside Fusion. We would bring image-controlled density and cells that follow the outline | Pending, last |
| Inkscape | A [built-in Voronoi fill](https://git.progress-linux.org/packages/fuchur/inkscape/tree/share/extensions/generate_voronoi.inx) with only cell size and border | Extensions are normally Python, so the engine needs a port or a bundled runtime. [Reviewed extensions](https://inkscape.org/release/addons/) install from inside Inkscape | Second |
| LightBurn | A [REST API](https://forum.lightburnsoftware.com/t/the-lightburn-rest-api-is-here/192868), announced in September 2026 as an experimental feature | A “Send to LightBurn” button or small helper. Whether a web page may call it directly is untested | Second, as a trial |
| Illustrator | Adobe’s newer plugin system is [not public for Illustrator](https://mapsoft.com/posts/illustrator-uxp-status.html) as of May 2026 | The older panel system still works, but may be replaced | Wait |
| Figma | Not checked | Plugins run JavaScript and [free publishing is possible after review](https://help.figma.com/hc/en-us/articles/360042293394), but no user has asked | Later, for reach |
| Onshape | A [free community Voronoi feature](https://forum.onshape.com/discussion/28597/new-featurescript-voronoi-face-lattice) from August 2025 | Needs a rewrite in Onshape’s own language | Skip |
| Shapr3D | Plugin options not checked | Correctly sized SVG and DXF files would answer the known request | Files only |

## Decisions

| Decision | State |
| --- | --- |
| Fusion 360 comes last. The owner has only a free account and it is no longer the main CAD program | Closed, by the owner on 26 December 2026 |
| Other tools come first, for example FreeCAD | Closed, by the owner on 26 December 2026 |
| Hans Kellner is not contacted now. First build something and judge whether it works. If it mostly repeats the existing add-in without a benefit, drop it. If it is clearly more useful, contacting its author about cooperation is optional | Closed, by the owner on 26 December 2026 |
| Which tool is the first | Open |

## First steps

1. Research FreeCAD: its workbenches, existing Voronoi add-ons, and whether the JavaScript engine can be used or needs a port to Python.
2. Before any Fusion 360 plugin: find out what publishing costs, where it is published, whether Autodesk must be contacted, and whether a free account is enough.

Code would live in `plugins/<tool>/` of [WebSVG/voronoi](https://github.com/WebSVG/voronoi).

## Risks

- **Upkeep:** every plugin breaks when its host changes. Ship one, and start the next only when the first has users and is stable.
- **Overlap in Fusion:** a second free add-in could split a small community, so a Fusion plugin only goes ahead if it is clearly more useful than the [existing one](https://github.com/hanskellner/Fusion360Voronoi). That one has 372 stars and uses the same Voronoi library.

## Draft message to Hans Kellner (not sent, on hold)

> Hi Hans, I maintain the WebSVG Voronoi editor, which uses the same Voronoi library as your add-in. I would like to bring two of its features to Fusion 360: cells that follow the outline of any shape, and an image that controls cell density. Would you be open to contributions, or would you prefer that I make a separate add-in? Everything stays free and open source.

It would go in an issue on https://github.com/hanskellner/Fusion360Voronoi/issues.

## Exit checks

- [ ] The owner picks the first tool.
- [ ] The plugin makes a pattern at the right size in that tool.
- [ ] People outside the project use it and it is stable.
