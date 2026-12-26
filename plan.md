# Voronoi editor: next-level plan

As of 26 December 2026. No editor code has been written and nothing has changed on GitHub.

- Live doc with the same plan: https://claude.ai/artifact/HfNSuWNb838XS9LxwifGpQ
- Mock-ups to try: [A](mockups/a-one-panel.html), [B](mockups/b-on-the-drawing.html), [C](mockups/c-try-next.html), or https://claude.ai/artifact/Wif2hTw5ry22doWUaqgkYu
- User stories: [user-stories.md](user-stories.md). Private material: [private/from-emails.md](private/from-emails.md), kept out of git, never to be published.
- Code: https://github.com/WebSVG/voronoi and https://github.com/WebSVG/svg-edge-editor. Live at https://voronoi-editor.web.app/ and https://websvg.github.io/voronoi/

## What Wassim asked for

- Improve the editor itself first. Plugins are put aside until later.
- Do not touch the old editor while building. Then replace it in the same repository, which has the popularity.
- Full clarity on the change, and on where the code is stored, before any work starts.
- Keep it a simple web app that opens right away and shows everything that can be done.
- Fix what was a struggle: adjusting the area size, real measures (inch and cm) if SVG export allows it, and the grid of controls that felt archaic. All controls were meant to be exposed.
- Think about it functionally: how it works and what it is used for. Look at 2 or 3 mock-ups before choosing.
- Frontend only. No backend unless justified, and no login unless a very valuable feature needs it. Sharing and other extras come little by little, designed carefully.
- Always free, with no ads. Grow like a startup, with plugins for official tools.

## Decided

- The first plugin will be for Fusion 360 (chosen 26 December 2026), after the new editor is done.

## Still open for Wassim

1. Which mock-up is closest, A, B or C, and what should change in it? Recommended: A, with the "Try next" pictures from C later.
2. Is the proposed way to replace the old editor fine (branch `next`, tag `v1-classic`, old one under `/classic/`)?
3. Can the displacement and turbulence filters go? CAD programs ignore them.
4. Will Wassim contact Hans Kellner about the existing Fusion add-in? This can wait until plugins start. A draft is at the end of this file.
5. Do the recommendations on audience (makers first) and real-size export hold?
6. Two GitHub discussions had no reply yet when they were read on 26 December: [41](https://github.com/WebSVG/voronoi/discussions/41) (relaxation slider) and [42](https://github.com/WebSVG/voronoi/discussions/42) (use as a chart).

## First step once approved

Test in Fusion 360 and Inkscape whether an SVG with a stated millimetre size, and coordinates correct at 96 dpi, opens at the right size. The result decides how export is written.

# The plan in detail

The proposal: make the editor the free, precise pattern tool for people who cut, print or mill things. First build a new interface beside the old one, with real-world size and better SVG import. Then let it replace the old one in the same repository. Plugins wait until that is done. It stays MIT-licensed, with no ads, no account and no paid tier.

## Recommendations and decisions

1. **First plugin.** Decided on 26 December 2026: Fusion 360, because users name it most and its add-ins can show a web page, so the editor’s JavaScript can be reused.
2. **Fusion: join or build.** Recommended: ask Hans Kellner about contributing to the [existing free add-in](https://github.com/hanskellner/Fusion360Voronoi) before writing a rival. It has 372 stars and uses the same Voronoi library.
3. **Main audience.** Recommended: makers (laser, CNC, 3D printing) before graphic designers. Most of the collected stories come from them.
4. **Export at real size.** The README lists this as a discarded feature. Recommended: reverse that, since it is now the most repeated request.

## The new interface

The recommendation is mock-up A, with the “Try next” pictures from C added later. All three are in the [mockups](mockups/) folder, with a live pattern to try.

| Mock-up | How it works | Good for | Weak point |
| --- | --- | --- | --- |
| A. One panel | Drawing on the left, every control in one fixed column on the right | Seeing everything that can be done; quick repeated changes | The column needs a tall enough window |
| B. On the drawing | Type sizes on the drawing itself; five buttons open one small group each | The largest, calmest drawing; tablets | Only one group is visible at a time |
| C. Try next | Six small pictures show where to go next; all controls run along the bottom | People who do not know what the settings mean | The drawing gets less height |

Two findings support A. Figma tried floating panels and [went back to fixed ones](https://www.figma.com/blog/our-approach-to-designing-ui3/), because they cramped the canvas on small screens and slowed heavy users. A [survey of pattern tools](https://www.cs.purdue.edu/homes/bbenes/papers/Gieseke21CGF.pdf) found that abstract parameters confuse people, and that controls placed on the drawing are clearer. So sizes are dragged on the drawing, and settings are named after what they change.

### What the user does

1. Open the page. A finished pattern is already there.
2. Set the size in mm, cm or inches, by typing or by dragging the edge.
3. Pick an outline, or import one.
4. Adjust the cells, bars and corners.
5. Move, add or remove single cells.
6. Save an SVG or DXF at real size, or copy a link.

### What happens to each old control

| Old control | New control |
| --- | --- |
| View width and height in pixels, “show unit”, unit ratio | Width, height and unit, with handles on the drawing |
| Seeds, maximum seeds | How many |
| Sampling, “walls away / stick” | Evenness |
| Map, cost against distance, cost power | Smaller cells at: side, centre, edge, or your own picture |
| Space between cells | Bar width, in real units |
| Edges, quadratic, cubic, minimum cell edge | Roundness |
| Separate choices for what to view and what to export | One choice: frame, pieces or lines. What you see is what is saved |
| Mouse: add, move, remove | The same three tools, above the drawing |
| Random colours | Pieces, with the colours kept in the file |
| Export seeds | Kept, so old seed files still open. A link does the same for simple patterns |
| Displacement and turbulence filters | Proposed for removal, because CAD programs ignore them |
| None | Undo and redo, outer rim, DXF |

## Where the code lives

Everything stays in [WebSVG/voronoi](https://github.com/WebSVG/voronoi), so its stars, issues, discussions and links are kept. Nothing is renamed or moved.

| Folder | Contents |
| --- | --- |
| `engine/` | The pattern maths, with no web page needed |
| `app/` | The new web editor |
| `classic/` | Today’s editor, unchanged |
| `plugins/fusion/` | The Fusion 360 add-in, later |

### How the new editor replaces the old one

1. **Build beside it.** Work happens on a branch called `next`. The current branch and both live addresses do not change.
2. **Preview it.** The new editor gets its own test address, and willing users from the discussions try it.
3. **Mark the old version.** Before the switch, today’s code gets a permanent tag, `v1-classic`.
4. **Switch.** `next` is merged into the main branch. The usual addresses open the new editor, and the old one stays available under `/classic/`.
5. **Go back if needed.** Restoring the tag brings the old editor back.

The first three steps change nothing for current users. The switch happens only when you approve it. It also changes how the site is put online, because the new editor needs a build step and the old one does not.

## No backend and no login

Everything in the mock-ups can run in the browser alone.

| Feature | Needs a server? |
| --- | --- |
| Drawing, import, SVG and DXF export | No |
| Remembering the last pattern | No, the browser stores it |
| Sharing a pattern by link | No for built-in outlines, as the settings fit in the link. Large imported outlines travel as a file |
| Gallery of real objects | No at first. People post on GitHub, and you add the good ones |
| Uploading to the gallery directly, short links | Yes. Add it only if the simple gallery is clearly used |
| Private saved projects on several devices | Yes, and a login. Not planned |

## Where the editor stands

The core idea is strong: cells follow a shape’s outline instead of being cut by it, and an image can control their density. The last code change was in July 2024, and four things in the code block the next step.

| What the code does today | Why it matters | Proposed change |
| --- | --- | --- |
| Exports pixel sizes with no physical unit; the millimetre display is only a label | Parts arrive at the wrong size in CAD | Size in mm or inches, written into the SVG, plus DXF export |
| Accepts only an SVG with exactly one path at the top level | Files with layers, groups or several paths are rejected | Read nested groups and basic shapes, then let the user pick the outline and holes |
| Finds what is inside a shape by asking the browser what is drawn at a screen position | The engine needs a visible page, so it cannot run in a plugin or on the command line | Calculate it geometrically |
| Places seeds with unseeded random numbers | The same settings never give the same pattern again unless the seeds are exported | A seed number, so a pattern can be repeated and shared as a link |

The repository also has no LICENSE file, although the README says MIT. Contributors and plugin stores will look for one.

### What users ask for

- **Repeatedly:** real-world size ([16](https://github.com/WebSVG/voronoi/issues/16), [39](https://github.com/WebSVG/voronoi/discussions/39), [40](https://github.com/WebSVG/voronoi/discussions/40)) and SVG import with layers or several paths ([16](https://github.com/WebSVG/voronoi/issues/16), [27](https://github.com/WebSVG/voronoi/issues/27), [31](https://github.com/WebSVG/voronoi/issues/31)).
- **Once each:** [relaxation slider](https://github.com/WebSVG/voronoi/discussions/41), [undo and preview](https://github.com/WebSVG/voronoi/issues/22), [colour export](https://github.com/WebSVG/voronoi/issues/33), [seamless tiling](https://github.com/WebSVG/voronoi/discussions/38), [text in cells](https://github.com/WebSVG/voronoi/issues/29), [use as a chart](https://github.com/WebSVG/voronoi/discussions/42), [bulk generation and an npm package](https://github.com/WebSVG/voronoi/discussions/35).

A competitor already covers part of this. [Made Good Designs](https://madegooddesigns.com/tools/voronoi-generator/) has a free generator with mm and inch sizes, DXF export and relaxation. Its frames are only rectangles, circles and ovals, so filling any shape remains the editor’s advantage.

## Plugins, in order

Fusion 360 comes first, then Inkscape and LightBurn. The order follows what users mention and how much of the JavaScript engine can be reused.

| Tool | What exists already | How ours would fit | Proposal |
| --- | --- | --- | --- |
| Fusion 360 | A [free add-in](https://github.com/hanskellner/Fusion360Voronoi) and a [paid one at $4.99 a month](https://marketplace.autodesk.com/apps/21f84e77-56fb-4bb0-849e-79830b183ccd) | The free add-in already shows its editor as a panel inside Fusion. We would bring image-controlled density and cells that follow the outline | First |
| Inkscape | A [built-in Voronoi fill](https://git.progress-linux.org/packages/fuchur/inkscape/tree/share/extensions/generate_voronoi.inx) with only cell size and border | Extensions are normally Python, so the engine needs a port or a bundled runtime. [Reviewed extensions](https://inkscape.org/release/addons/) install from inside Inkscape | Second |
| LightBurn | A [REST API](https://forum.lightburnsoftware.com/t/the-lightburn-rest-api-is-here/192868), announced in September 2026 as an experimental feature | A “Send to LightBurn” button or small helper. Whether a web page may call it directly is untested | Second, as a trial |
| Illustrator | Adobe’s newer plugin system is [not public for Illustrator](https://mapsoft.com/posts/illustrator-uxp-status.html) as of May 2026 | The older panel system still works, but may be replaced | Wait |
| Figma | Not checked | Plugins run JavaScript and [free publishing is possible after review](https://help.figma.com/hc/en-us/articles/360042293394), but no user has asked | Later, for reach |
| Onshape | A [free community Voronoi feature](https://forum.onshape.com/discussion/28597/new-featurescript-voronoi-face-lattice) from August 2025 | Needs a rewrite in Onshape’s own language | Skip |
| Shapr3D | Plugin options not checked | Correctly sized SVG and DXF files would answer the known request | Files only |

## Phases

The new editor comes first, and plugins start only after it has replaced the old one.

*Diagram: Each phase opens the next only when its check passes (roadmap · 4 phases, 3 checks)*

1\. New editor, beside the old one · New interface, real size, DXF, better SVG import · Pattern maths kept separate from the page from day one\
Check: sizes are right in Fusion and Inkscape, and test users approve\
2\. The new editor replaces the old one · Same repository and addresses, old one under /classic/ · npm package for bulk SVGs, gallery of real objects\
Check: the new editor is stable and the engine runs without a page\
3\. First plugin · Fusion 360, with or alongside the existing add-in · Guides for each use\
Check: people outside the project use the plugin and it is stable\
4\. More tools, more contributors · Inkscape and LightBurn, then Figma for reach · Seamless tiling, colour export, puzzle-style edges

Phase 1 starts with the size test in Fusion 360, because its result decides how export is written. The current site stays as it is throughout phase 1.

## Growing while free, with no ads

The growth loop is simple: someone makes a real object, shows it, and the next person opens the same pattern and changes it.

- **Shareable patterns:** a link that opens the editor with the same shape, seeds and settings.
- **Gallery of real objects:** photos with a “start from this” button, posted with their makers’ permission. The hard drive rack and lamp shade are good first entries.
- **Pages for each use:** short guides such as “Voronoi panel for a laser cutter” or “Voronoi in Fusion 360”. Google visits have grown strongly since 2022 (figures in [private/from-emails.md](private/from-emails.md)).
- **Plugin stores:** each listing is a new way for people to find the editor.
- **Contributors:** a separate, tested engine and a few well-described starter issues. Past users have already sent fixes.

**Measure exports, not visits.** An export means the tool did its job. A simple anonymous count is enough, stated openly on the page.

**Money:** hosting a static page costs little, so donations can stay optional through the [Open Collective](https://opencollective.com/micro-web-stacks) already linked in the repository. Grants could fund larger work. [NLnet’s Restack call](https://nlnet.nl/restack/) offers €5,000 to €50,000, but it targets internet infrastructure and closes on 3 January 2027 at noon CET. The fit is weak and the date is close, so I would skip this round.

## Risks and what is still untested

- **Size in Fusion 360:** the README notes that Fusion ignores SVG scaling. [Forum users also report](https://forums.autodesk.com/t5/fusion-support-forum/fix-dimensions-of-imported-svg/m-p/12481033) that it assumes 96 dots per inch, even when the file says millimetres. The export should therefore use coordinates that are correct at 96 dpi and state the millimetre size too. Test this before building the export.
- **Upkeep:** every plugin breaks when its host changes. Ship one, and start the next only when the first has users and is stable.
- **Overlap in Fusion:** a second free add-in could split a small community, which is why contacting Hans Kellner comes first.
- **Browser support:** the README warns of a blank page in Firefox. This needs a fresh check.
- **Edge editor:** the [SVG edge editor](https://github.com/WebSVG/svg-edge-editor) could later become a cell-edge style in the main editor, for puzzle makers. That is the puzzle-style edges item in phase 4.

The GitHub discussion pages could not be opened while writing this. Their requests are taken from the collected [user stories](user-stories.md).

## Draft message to Hans Kellner (not sent)

> Hi Hans, I maintain the WebSVG Voronoi editor, which uses the same Voronoi library as your add-in. I would like to bring two of its features to Fusion 360: cells that follow the outline of any shape, and an image that controls cell density. Would you be open to contributions, or would you prefer that I make a separate add-in? Everything stays free and open source.

It would go in an issue on https://github.com/hanskellner/Fusion360Voronoi/issues.
