# How the editor is built

Plain JavaScript modules without a build step, dependencies or server code. Putting the site online means publishing the files.

## Where the code lives

Everything stays in [WebSVG/voronoi](https://github.com/WebSVG/voronoi), so its stars, issues, discussions and links are kept. Nothing is renamed or moved.

| Path | Contents |
| --- | --- |
| `index.html` | The page of the editor |
| `app/` | The editor and its guides. Each file is described in [app/README.md](https://github.com/WebSVG/voronoi/blob/next/app/README.md) |
| `engine/` | The pattern maths, with no web page needed. Tests in `engine/test/` |
| `3d/`, `core/` | The 3D page, and its calculation in Rust, which the page runs as WebAssembly. Described in [3d/README.md](https://github.com/WebSVG/voronoi/blob/next/3d/README.md) |
| `classic/` | The first editor, unchanged. `classic/index.html` loads `src/main.js`. The pattern code is in `src/voronoi_diag.js`, `seeds.js` and `shape.js`, the page controls in `src/main.js` and `main_bs.js`, the Voronoi library in `libs/rhill-voronoi-core.js` |
| `media/` | Pictures that other pages may show. Stays in place |
| `firebase.json` | What goes to Firebase, and `no-cache` so that browsers check for new files each time |
| `google55d183abe8d7d54b.html` | Proves to Google that the site is the owner's. Keep it |

Branches: `next` for work, `master` for what is online on GitHub Pages. The tag `v1-classic` marks the last state before the new editor.

## Two sites

| Address | How it is updated |
| --- | --- |
| https://voronoi-editor.web.app/, the main address, also for search engines | Upload to Firebase, only with the owner's OK |
| https://websvg.github.io/voronoi/, the copy for testing first | By itself after a push to `master` |

Both name the first one as the original (`rel=canonical`). The steps are in [WORKFLOW.md](../WORKFLOW.md#putting-a-version-online).

## No backend and no login

Everything the editor does runs in the browser alone.

| Feature | Needs a server? |
| --- | --- |
| Drawing, import, SVG and DXF export | No |
| Remembering the last pattern | No, the browser stores it |
| Sharing a pattern by link | No for built-in outlines, as the settings fit in the link. Large imported outlines travel as a file |
| Gallery of real objects | No at first. People post on GitHub, and you add the good ones |
| Uploading to the gallery directly, short links | Yes. Add it only if the simple gallery is clearly used |
| Private saved projects on several devices | Yes, and a login. Not planned |
