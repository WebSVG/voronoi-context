# Voronoi editor: project knowledge

Everything a person or an agent needs to continue the Voronoi editor project without the chats it came from. Started on 26 December 2026, when Voronoi moved out of the "Electro" Claude project.

## What the project is for

Turn the [Voronoi editor](https://voronoi-editor.web.app/) into the free, precise pattern tool for people who cut, print or mill things. It stays a simple web app that opens right away, free and without ads. First comes a better editor, then plugins and a community around it.

## Read in this order

| File | What it holds |
| --- | --- |
| [AGENTS.md](AGENTS.md) | The rules and the way of working |
| [plan.md](plan.md) | The owner's wishes, decisions, open questions, the plan and its risks. **This is the current state** |
| [owner-words.md](owner-words.md) | The owner's request for the new editor, word for word |
| [mockups/](mockups/README.md) | Clickable interface proposals. Version 2 of `a2-collapsible.html` was chosen |
| [user-stories.md](user-stories.md) | Who uses the editor, for what, and what they ask for. Public sources only |
| `private/from-emails.md` | Names, email links and visitor figures. Ignored by git, so it isn't in a fresh clone. See [below](#set-up-a-new-computer) |

## Where things are

| What | Place | State on 26 December 2026 |
| --- | --- | --- |
| Editor code | [WebSVG/voronoi](https://github.com/WebSVG/voronoi), public, branch `master`. Clone: `../voronoi` | `master`: online on GitHub Pages, the new editor and `classic/`. `next`: work before it goes online |
| Edge editor for puzzle makers | [WebSVG/svg-edge-editor](https://github.com/WebSVG/svg-edge-editor), public. Clone: `../svg-edge-editor` | Last change November 2022. Its live demo is offline |
| Live editor | <https://voronoi-editor.web.app/>, on Firebase Hosting | In use |
| Second address | <https://websvg.github.io/voronoi/>, on GitHub Pages | In use |
| User questions | [Issues](https://github.com/WebSVG/voronoi/issues) and [discussions](https://github.com/WebSVG/voronoi/discussions) | Discussions 41 and 42 waited for a reply |
| Donations | [Open Collective](https://opencollective.com/micro-web-stacks) | Optional, linked from the repository |
| Plan and mock-ups as private pages | [Plan](https://claude.ai/artifact/HfNSuWNb838XS9LxwifGpQ), [working preview of the new editor](https://claude.ai/artifact/NTne8zaEPWcGvQbsW6aNfz) and its [user guide](https://claude.ai/artifact/8KSrqwWfNxHB2BtzD99etP), [collapsible panels](https://claude.ai/artifact/FgxKCycE6arfgjZQ7zirjA), [first mock-ups](https://claude.ai/artifact/Wif2hTw5ry22doWUaqgkYu), [user stories](https://claude.ai/artifact/3GWcB2xqo6ttA4d93uy9Tf) | Copies of the files here, open only to the owner's account |
| Voronoi page on the owner's website | [Data file](https://github.com/HomeSmartMesh/smart-home-projects/blob/main/data/projects/voronoi.yaml) in HomeSmartMesh/smart-home-projects | Belongs to the website project, with its photos |

## The code today

The new editor is described in `../voronoi/app/README.md` on the branch `next`. The rest of this section is about the old one.

The editor is plain JavaScript without a build step. `index.html` loads `src/main.js`. The pattern code is in `src/voronoi_diag.js`, `seeds.js` and `shape.js`, the page controls in `src/main.js` and `main_bs.js`. The Voronoi library is `libs/rhill-voronoi-core.js`. `firebase.json` publishes the repository's root folder. What limits the code is listed in [plan.md](plan.md#where-the-editor-stands).

To try it locally, run `python -m http.server 8080 --bind 127.0.0.1` in `../voronoi` and open <http://localhost:8080>.

## Set up a new computer

The three repositories sit next to each other in one folder. Its name and place are free, because all paths here are relative.

1. Install Git and Python, and add the computer's SSH key to GitHub.
2. Create a folder, such as `WebSVG`, and run this in it:

   ```text
   git clone git@github.com:WebSVG/voronoi-context.git
   git clone git@github.com:WebSVG/voronoi.git
   git clone git@github.com:WebSVG/svg-edge-editor.git
   ```

3. Create `CLAUDE.md` in that folder with the one line `@voronoi-context/AGENTS.md`.
4. In the Claude app, add the folder to the app's folders and turn on Remote Control. Put its new path into the project instructions.
5. If the private notes are needed, copy `PRIVATE-from-emails.md` from the owner's private Google Drive folder `Projects/voronoi` to `private/from-emails.md`.
