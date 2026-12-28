# Voronoi editor: next-level plan

As of 28 December 2026. The new editor is online at its main address https://voronoi-editor.web.app/ and at https://websvg.github.io/voronoi/. The classic one is under `/classic/` on both.

- Live doc of the plan: https://claude.ai/artifact/HfNSuWNb838XS9LxwifGpQ (behind this file since the decisions of 26 December, afternoon)
- Current mock-up: [collapsible panels](mockups/a2-collapsible.html), or https://claude.ai/artifact/FgxKCycE6arfgjZQ7zirjA
- First mock-ups: [A](mockups/a-one-panel.html), [B](mockups/b-on-the-drawing.html), [C](mockups/c-try-next.html), or https://claude.ai/artifact/Wif2hTw5ry22doWUaqgkYu
- User stories: [user-stories.md](user-stories.md). Private material: [private/from-emails.md](private/from-emails.md), kept out of git, never to be published.
- Code: https://github.com/WebSVG/voronoi and https://github.com/WebSVG/svg-edge-editor. Live at https://voronoi-editor.web.app/ and https://websvg.github.io/voronoi/

## Next steps

Nothing is half finished: `next`, `master` and both sites hold the same version, `6c7baf3`.

**Waits for the owner**

1. Request indexing in Search Console for https://voronoi-editor.web.app/ and https://voronoi-editor.web.app/app/guide.html. Possible again since 28 December 2026, because the daily quota was used up the day before. It needs the owner's sign-in.
2. Discussions [41](https://github.com/WebSVG/voronoi/discussions/41) (relaxation) and [42](https://github.com/WebSVG/voronoi/discussions/42) (use as a chart) have no reply. The owner wanted to wait until the features exist. Relaxation exists now, so 41 could be answered. Use as a chart isn't built. Any reply needs the owner's approval.
3. A LICENSE file for WebSVG/voronoi. The README and `package.json` say MIT, but the file is missing. Contributors and plugin stores look for it.

**Ideas, not started and in no fixed order**

- A short video on a page of its own, and pages for each use with photos. See [Growing while free](#growing-while-free-with-no-ads).
- A gallery of real objects, with their makers' permission.
- Seamless tiling, asked for in [discussion 38](https://github.com/WebSVG/voronoi/discussions/38).
- An npm package of the engine for bulk use, asked for in [discussion 35](https://github.com/WebSVG/voronoi/discussions/35).
- Curved puzzle edges from the [SVG edge editor](https://github.com/WebSVG/svg-edge-editor).
- From the classic editor: cutting cells sharply at the outline, and the "walls stick" choice.
- An anonymous count of exports, stated openly on the page.
- Plugins, FreeCAD before the others and Fusion 360 last. See [Plugins, in order](#plugins-in-order).
- Deferred by the owner: text in cells, [issue 29](https://github.com/WebSVG/voronoi/issues/29). Write nothing there.

**Not tested yet:** Safari, dropping files on Linux with Wayland, and the last changes (dark theme, two colours) on a real phone.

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

All on 26 December 2026.

- **Interface:** mock-up A, one panel on the side, with the "Try next" pictures from C. The panel gets collapsible sections: as many open as the height allows, and a section that is opened moves fully into view. "Try next" may sit at the bottom.
- **Not everything at once:** every function stays reachable, but showing all of them together would overwhelm people. Rare functions, such as relaxation, are harder to find and never disturb the standard flow.
- **Replacing the old editor:** branch `next`, tag `v1-classic`, the old editor kept under `/classic/`. This approves the method, not the switch.
- **Displacement and turbulence stay.** Wassim's idea, not final: a special mode that turns them on and leaves CAD export.
- **Export at real size.**
- **Discussions 41 and 42** get no reply until the features are developed.
- **Plugins are low priority, and Fusion 360 comes last among them.** This replaces the earlier choice of Fusion 360 as first plugin. Other tools come first, for example FreeCAD. Wassim has only a free Fusion account and it is no longer his main CAD program.
- **Hans Kellner is not contacted now.** First build something and judge whether it works. If it would mostly repeat his add-in without a benefit, drop it. If it is clearly more useful, contacting him about cooperation is optional.

- **Side panel:** version 2 of [a2-collapsible.html](mockups/a2-collapsible.html), the sections with shortcuts on the edge. Sections start open, because scrolling is easy, and people may still close them. The shortcuts show which sections are on screen, and each shortcut is visually tied to its section, for example by a background shade.
- **The real implementation may start** (26 December 2026, afternoon). It happens on the branch `next`. The switch still needs an approval of its own.

- **Panel, second round** (26 December 2026, evening): "More" replaces "Rarely used" and follows "Try next". On and off choices are checkboxes. Controls that don't apply stay visible but grey, so nothing moves on a click. Links to the user guide and the source code are at the top of the page.
- **Panel colours:** two soft shades that alternate. Decided after comparing them with the first colours.
- **Links** to the user guide and the source code open in a new page and show an arrow. The source code link has the GitHub icon.

- **"Make" stays** as the name of the section with Frame, Pieces and Lines, as plain buttons without pictures. "Fill" was considered. It means the colour inside a shape in drawing programs, so people would look for colours there.
- **Guide inside the editor:** "User guide" darkens the page and shows one function at a time, with pictures. It opens only on request and never by itself. The long guide stays on a page of its own, linked from the last step.
- **Resize grips:** small grey bars at the right and at the bottom. There is no diagonal one.
- **Stars on GitHub:** the link at the top says "Star on GitHub" and replaces "Source code", as many projects do. It opens the repository. The last step of the guide mentions it too. No automatic star and no reward for one, because [GitHub's rules](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) forbid both.
- **Cells are always easy to see:** the cell centres are shown by default. The switches "Cell centres" and "Cell borders" are the first line of the section Cells. They are not in Make, because they are a help on the screen and not part of the saved file. The borders stay off by default, because the dots are enough.
- **Guides use moving pictures** where a function changes something. `app/guide/make.mjs` draws them with the engine. They stand still for people who switched off animations.

- **User guide** has a button of its own with a book icon, next to the title. "Star on GitHub" moved away from it, to the bottom left corner of the drawing. The owner likes the guide a lot.
- **Theme: blue** (26 December 2026). The owner chose it over green, grey and orange, and finds everything else perfect now. The colours are in the first lines of `app/style.css`. The pictures of the guides get theirs from `app/guide/make.mjs`.
- **The old editor stays online for good** as the classic version, linked from the new one. "Classic editor" stands beside "Star on GitHub".

- **Same look as the classic editor at the start** (27 December 2026), so that its users feel at home: Pieces is the default, in the classic violet `#d3cfdd`, with its blue dots in a black ring. Links made before this change still open as a frame.
- **Colours of pieces:** "One colour" with a colour picker, or "Randomize colours". The Make icon shows separate pieces.
- **Two modes and no more** (27 December 2026): controls at the side, or below the drawing. Below it, the shortcuts are tabs and one section is open at a time over the full width. The owner chose this version B over all sections open (A) and shortcuts at the side (C).
- **The window chooses the mode, a click wins:** narrower than 1.25 times its height means below, otherwise at the side. Only a choice against the window is stored, in the browser. A click on the mode that suits the window makes it automatic again, so no third setting is needed. Phones keep a layout of their own.
- **Small screens, asked for on 27 December 2026.** Online on both sites since the same day (`96e3b17`), after the owner tested it on a phone on the GitHub copy. The way to do it from now on: test on GitHub first, then Firebase after the owner's OK.
  - Upright phones and tablets give 54% of the height to the drawing, and one row of buttons, with icons on phones. On a 390 × 844 screen the pattern goes from 283 × 170 to 340 × 340 pixels.
  - Phones held sideways have narrow controls at the side.
  - A phone starts with 25 cells on 150 × 150 mm when upright, and with 30 cells on 200 × 120 mm sideways. The square was Claude's choice, because it uses the larger area. Tablets and computers still start with 60 cells on 200 × 120 mm.
  - Cell centres are at most 5.5 pixels wide on phones instead of 8, and down to 3 where cells are small, on every screen.
  - Two fingers zoom and move the view. **Fit**, or zooming out, shows everything again.
  - Cells can be edited by touch. Move drags a cell. Add and Remove show the change while the finger is down and do it when it lifts. A second finger, or sliding off the pattern, cancels.
  - Checked in simulated sizes from 320 × 568 to 1280 × 800, and by the owner on a real phone.
- **Star on GitHub and Classic editor** stand beside the user guide when the controls are below, and at the bottom left of the drawing when they are at the side.
- **Guides:** the highlights fit both modes, a step shows how to change the mode, and the pictures use the violet pieces.

- **Icon for dark and light browsers** (27 December 2026): white cells in a blue frame, because the old dark outline disappeared on dark tabs. Also as `favicon.ico`, and as `app/icon-180.png` for the home screen of a phone. On both sites since the same day (`3e2023b`), with the owner's OK.
- **Dark theme D** (27 December 2026): the owner chose it from [four mock-ups](mockups/dark-themes/README.md). The pattern keeps its colours, and the light theme is unchanged. The owner then asked for a choice by hand: **Light, Dark or System**, with System at the start. Nobody finds it under More, said the owner, so it is one small button beside the user guide that goes through the three. The browser remembers the choice, and the guide page follows. The owner finds the dark theme and the two colours good. The button shows one icon, the current setting, dark on a light bar and light on a dark one. The owner first saw all three icons at once: the browser most likely mixed the new page with an older style file it had kept. So the page now holds only one icon, asks for changed files under a new address (`?v=2` in `index.html` and `app/guide.html`, to raise when those files change), and `firebase.json` tells browsers to check for new files each time. On both sites since the same day (`6c7baf3`), with the owner's OK.
- **Two colours, cells and frame** (27 December 2026): the owner found frame, cells and paper confusing, three things for two, so the paper is gone again. Frame colour is everything between and around the cells. It starts white for Pieces and, by Claude's choice, dark blue for Frame, until a colour is picked. Then both use it. Openings of a frame show the cells colour on the screen only. An SVG of pieces gets the frame as one shape below them (`id="frame"`) only when a colour other than white was picked, so files for cutting stay as they were. Lines have no colours: their SVG is always black. DXF has none either.
- **Better search results** (27 December 2026). Facts from Google's documentation: the choice of the small picture beside a result is automatic, but a page can suggest one with `og:image`. A star or price line for an app needs real ratings shown on the page, so we don't have it and don't invent it. Videos are only listed for pages whose main content is the video. The editor now has a clear title and description, a real picture (`app/share.png`, 1200 × 630), permission for large previews, a description as a web app, and a plain link to the guide. The guide has its own title and description. Google decides when and whether it shows them.
- **Ideas for later:** a short video on a page of its own, and pages for each use with photos.

## Where the new editor stands

On 26 December 2026 a first working version exists on the branch `next` of `../voronoi`, in `engine/` and `app/`. It is pushed to GitHub since 26 December 2026, with the owner's approval. See `app/README.md` there to run it.

- Works: size in mm, cm and inch, four outlines, SVG import with groups, transforms, several shapes and holes, cell number, evenness, density by direction or picture, bar width, rim, roundness, frame, pieces and lines, "Try next", undo, moving, adding and removing cells, zoom, SVG and DXF at real size, links, design files, seeds of the old editor, relaxation, picture mode for displacement and turbulence.
- No build step was needed, so putting the site online stays as simple as today.
- The owner says that the saved SVG and DXF files are fine (26 December 2026). The programs were not named. The owner tested Firefox on 27 December 2026 and it works very well. **Not tested yet:** Safari.
- Not carried over from the old editor: cutting cells sharply at the outline, and the "walls stick" choice. Not built yet: seamless tiling, text in cells, a gallery.

- The user guide of the old editor was the README of `../voronoi`. Much of it doesn't apply to the new editor: seeds, cubic cells, minimum edge, cell cutting, and the unit ratio as a workaround. The new editor has its own page, `app/guide.html`. Since the switch, the README describes the new editor, and the old text is in `classic/README.md`.
- Printed examples are at https://homesmartmesh.github.io/3dprinting/voronoi/ for now. The page may move to a site of the electronics project. Then change the link in `app/guide.html`.

## Still open for Wassim

The open GitHub issues are sorted in [issues.md](issues.md). Each solution is discussed on its own.

What waits for the owner is under [Next steps](#next-steps).

Working assumption, not confirmed: when a choice must favour one audience, makers (laser, CNC, 3D printing) come before graphic designers.

Before any Fusion 360 plugin: find out what publishing costs, where it is published, whether Autodesk must be contacted, and whether a free account is enough.

## First check of the exported files

Test in Fusion 360 and Inkscape whether an SVG with a stated millimetre size, and coordinates correct at 96 dpi, opens at the right size.

Result: the export writes both. The owner was asked to open a new DXF in Fusion 360 on 27 December 2026 and answered "all good". No result is recorded for Inkscape or for SVG in Fusion 360.

# The plan in detail

Written on 26 December 2026, before the new editor was built. Phases 1 and 2 are done except the npm package and the gallery. Where this part differs from [Decided](#decided), the decision counts.

The proposal: make the editor the free, precise pattern tool for people who cut, print or mill things. First build a new interface beside the old one, with real-world size and better SVG import. Then let it replace the old one in the same repository. Plugins wait until that is done. It stays MIT-licensed, with no ads, no account and no paid tier.

## Recommendations and decisions

1. **First plugin.** Not Fusion 360 any more: other tools such as FreeCAD come first, and Fusion is pending with the lowest priority. See [Decided](#decided).
2. **Fusion: join or build.** Decided later, once there is something to compare with the [existing free add-in](https://github.com/hanskellner/Fusion360Voronoi). It has 372 stars and uses the same Voronoi library.
3. **Main audience.** Recommended: makers (laser, CNC, 3D printing) before graphic designers. Most of the collected stories come from them.
4. **Export at real size.** Decided. The old README lists this as a discarded feature, but it is now the most repeated request.

## The new interface

Mock-up A was chosen, with the “Try next” pictures from C and collapsible sections. The three versions of those sections are in [a2-collapsible.html](mockups/a2-collapsible.html). The first three mock-ups are in the [mockups](mockups/) folder, with a live pattern to try.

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
| Displacement and turbulence filters | Kept, in a picture mode that switches CAD export off |
| None | Relaxation, among the rarely used functions |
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

1. **Build beside it.** Done on the branch `next`.
2. **Put it online beside the old one.** Done on 26 December 2026 with the owner's approval: `next` (b7da1c6) went into `master`. It only added the folders `app/` and `engine/`. The new editor is at https://websvg.github.io/voronoi/app/, and the old one is unchanged at the usual address. The owner tests both there. The new editor links to the old one.
3. **Link both ways.** Done on 27 December 2026: each editor links to the other.
4. **Switch.** Done on GitHub Pages on 27 December 2026 with the owner's approval. The tag `v1-classic` marks the last state before the new editor. The old editor is in `classic/` with its pages, code, sample files and guide. `media/` stays in place, because other pages may show its pictures. The page of the new editor is `index.html` in the root folder. `app/` leads there and keeps the design of a shared link.
5. **Go back if needed.** Reverting the switch brings the old page back to the usual address.

The Firebase site followed on 27 December 2026 with the owner's approval. https://voronoi-editor.web.app/ is the main address for search engines, because most visitors from Google land there. Both sites name it as the original (`rel=canonical`).

GitHub Pages updates by itself after a push to `master`. The Firebase site needs an upload of its own, from a clean `master` in `../voronoi`: `npx firebase-tools deploy --only hosting --project voronoi-editor`. The steps are in [AGENTS.md](AGENTS.md#putting-a-version-online). After an upload, check that `/.git/config` gives 404: the first upload took the hidden folder with it for a few minutes. It held nothing that isn't public on GitHub, and `firebase.json` now leaves hidden folders out.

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

The repository also has no LICENSE file (still true on 28 December 2026), although the README says MIT. Contributors and plugin stores will look for one.

### What users ask for

- **Repeatedly:** real-world size ([16](https://github.com/WebSVG/voronoi/issues/16), [39](https://github.com/WebSVG/voronoi/discussions/39), [40](https://github.com/WebSVG/voronoi/discussions/40)) and SVG import with layers or several paths ([16](https://github.com/WebSVG/voronoi/issues/16), [27](https://github.com/WebSVG/voronoi/issues/27), [31](https://github.com/WebSVG/voronoi/issues/31)).
- **Once each:** [relaxation slider](https://github.com/WebSVG/voronoi/discussions/41), [undo and preview](https://github.com/WebSVG/voronoi/issues/22), [colour export](https://github.com/WebSVG/voronoi/issues/33), [seamless tiling](https://github.com/WebSVG/voronoi/discussions/38), [text in cells](https://github.com/WebSVG/voronoi/issues/29), [use as a chart](https://github.com/WebSVG/voronoi/discussions/42), [bulk generation and an npm package](https://github.com/WebSVG/voronoi/discussions/35).

A competitor already covers part of this. [Made Good Designs](https://madegooddesigns.com/tools/voronoi-generator/) has a free generator with mm and inch sizes, DXF export and relaxation. Its frames are only rectangles, circles and ovals, so filling any shape remains the editor’s advantage.

## Plugins, in order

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

## Phases

The new editor comes first, and plugins start only after it has replaced the old one.

*Diagram: Each phase opens the next only when its check passes (roadmap · 4 phases, 3 checks)*

1\. New editor, beside the old one · New interface, real size, DXF, better SVG import · Pattern maths kept separate from the page from day one\
Check: sizes are right in Fusion and Inkscape, and test users approve\
2\. The new editor replaces the old one · Same repository and addresses, old one under /classic/ · npm package for bulk SVGs, gallery of real objects\
Check: the new editor is stable and the engine runs without a page\
3\. First plugin · A tool other than Fusion 360, for example FreeCAD · Guides for each use\
Check: people outside the project use the plugin and it is stable\
4\. More tools, more contributors · Inkscape and LightBurn, then Figma for reach, Fusion 360 last · Seamless tiling, colour export, puzzle-style edges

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
- **Overlap in Fusion:** a second free add-in could split a small community, so a Fusion plugin only goes ahead if it is clearly more useful than the existing one.
- **Browser support:** Firefox works, checked by the owner on 27 December 2026. Safari is not tested.
- **Edge editor:** the [SVG edge editor](https://github.com/WebSVG/svg-edge-editor) could later become a cell-edge style in the main editor, for puzzle makers. That is the puzzle-style edges item in phase 4.

The GitHub discussion pages could not be opened while writing this. Their requests are taken from the collected [user stories](user-stories.md).

## Draft message to Hans Kellner (not sent, on hold)

> Hi Hans, I maintain the WebSVG Voronoi editor, which uses the same Voronoi library as your add-in. I would like to bring two of its features to Fusion 360: cells that follow the outline of any shape, and an image that controls cell density. Would you be open to contributions, or would you prefer that I make a separate add-in? Everything stays free and open source.

It would go in an issue on https://github.com/hanskellner/Fusion360Voronoi/issues.
