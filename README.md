# Voronoi editor: project knowledge

Everything a person or an agent needs to continue the Voronoi editor project without the chats it came from. Started on 26 December 2026, when Voronoi moved out of the "Electro" Claude project.

## What the project is for

Turn the [Voronoi editor](https://voronoi-editor.web.app/) into the free, precise pattern tool for people who cut, print or mill things. It stays a simple web app that opens right away, free and without ads. First comes a better editor, then plugins and a community around it.

## Read in this order

| File | What it holds |
| --- | --- |
| [AGENTS.md](AGENTS.md) | The rules and the way of working |
| [plan.md](plan.md) | **The current state.** It starts with the [to-do list](plan.md#next-steps), then come wishes, decisions, the plan and its risks |
| [owner-words.md](owner-words.md) | What the owner asked for and answered, word for word |
| [issues.md](issues.md), [issue-answers.md](issue-answers.md) | The GitHub issues, sorted, and the answers that were posted |
| [corners.md](corners.md) | How round corners and the tool diameter are calculated |
| [mockups/](mockups/README.md) | Clickable interface proposals. Version 2 of `a2-collapsible.html` was chosen |
| [user-stories.md](user-stories.md) | Who uses the editor, for what, and what they ask for. Public sources only |
| `private/from-emails.md` | Names, email links and visitor figures. Not in git, and not needed to continue the work. See [below](#not-on-github) |

## Where things are

| What | Place | State on 28 December 2026 |
| --- | --- | --- |
| Editor code | [WebSVG/voronoi](https://github.com/WebSVG/voronoi), public, branch `master`. Clone: `../voronoi` | `master`: online on GitHub Pages, the new editor and `classic/`. `next`: work before it goes online |
| Edge editor for puzzle makers | [WebSVG/svg-edge-editor](https://github.com/WebSVG/svg-edge-editor), public. Clone: `../svg-edge-editor` | Last change November 2022. Its live demo is offline |
| Live editor | <https://voronoi-editor.web.app/>, on Firebase Hosting | In use |
| Second address | <https://websvg.github.io/voronoi/>, on GitHub Pages | In use |
| User questions | [Issues](https://github.com/WebSVG/voronoi/issues) and [discussions](https://github.com/WebSVG/voronoi/discussions) | Issue 29 is open and deferred. Discussions 41 and 42 have no reply |
| Donations | [Open Collective](https://opencollective.com/micro-web-stacks) | Optional, linked from the repository |
| Plan and mock-ups as private pages | [Plan](https://claude.ai/artifact/HfNSuWNb838XS9LxwifGpQ), [working preview of the new editor](https://claude.ai/artifact/NTne8zaEPWcGvQbsW6aNfz) and its [user guide](https://claude.ai/artifact/8KSrqwWfNxHB2BtzD99etP), [collapsible panels](https://claude.ai/artifact/FgxKCycE6arfgjZQ7zirjA), [first mock-ups](https://claude.ai/artifact/Wif2hTw5ry22doWUaqgkYu), [user stories](https://claude.ai/artifact/3GWcB2xqo6ttA4d93uy9Tf) | Old copies, open only to the owner's account. The files here are newer, and nothing is only there |
| Voronoi page on the owner's website | [Data file](https://github.com/HomeSmartMesh/smart-home-projects/blob/main/data/projects/voronoi.yaml) in HomeSmartMesh/smart-home-projects | Belongs to the website project, with its photos |

## The code today

The new editor is plain JavaScript without a build step. Its files are described in [app/README.md](https://github.com/WebSVG/voronoi/blob/next/app/README.md) of `../voronoi`: the page in `app/` and `index.html`, the pattern maths and its tests in `engine/`. `firebase.json` publishes the repository's root folder.

The classic editor is in `classic/` and stays as it is. `classic/index.html` loads `classic/src/main.js`. The pattern code is in `src/voronoi_diag.js`, `seeds.js` and `shape.js`, the page controls in `src/main.js` and `main_bs.js`, and the Voronoi library in `libs/rhill-voronoi-core.js`.

To try it locally, run `python -m http.server 8080 --bind 127.0.0.1` in `../voronoi` and open <http://localhost:8080>.

## Continue somewhere else

The work needs only these repositories. It doesn't need the chats, the Claude project or the computer where it was done.

| Repository | Needed for |
| --- | --- |
| [WebSVG/voronoi-context](https://github.com/WebSVG/voronoi-context), branch `main` | Always. Rules, plan, decisions and to-dos |
| [WebSVG/voronoi](https://github.com/WebSVG/voronoi), branch `next` | Always. The editor, its tests and both sites |
| [WebSVG/svg-edge-editor](https://github.com/WebSVG/svg-edge-editor), branch `main` | Only for the idea of puzzle edges |

### Set up a computer

The repositories sit next to each other in one folder. Its name and place are free, because all paths here are relative.

1. Install Git, Node.js 24 and Python 3, and add the computer's SSH key to GitHub.
2. Create a folder, such as `WebSVG`, and run this in it:

   ```text
   git clone git@github.com:WebSVG/voronoi-context.git
   git clone -b next git@github.com:WebSVG/voronoi.git
   git clone git@github.com:WebSVG/svg-edge-editor.git
   ```

3. Create `CLAUDE.md` in that folder with the one line `@voronoi-context/AGENTS.md`. Point any other agent to the same file.
4. Check the copy: `node --test` in `voronoi/engine` passes all tests, and the editor opens as described [above](#the-code-today).

Git and the tests need nothing else to be installed. There are no dependencies and no build step.

### Start a new Claude project or another agent

Give it access to the folder or the repositories above, and this text as its instructions:

> This project improves the WebSVG Voronoi editor, a free and simple web app without ads. Read voronoi-context/README.md first and follow voronoi-context/AGENTS.md. The current state and the to-dos are in voronoi-context/plan.md. Save every decision, wish and result in voronoi-context in the same turn, commit it and push it. Never publish anything from voronoi-context/private. Post nothing in my name without my approval.

### Not on GitHub

| What | Where | Needed? |
| --- | --- | --- |
| Private notes from emails | `PRIVATE-from-emails.md` in the owner's private Google Drive folder `Projects/voronoi` | Only for thanking people or visitor figures. Copy it to `private/from-emails.md` |
| Sign-in to Firebase | The owner's Google account | For uploads to voronoi-editor.web.app. Sign in again on each computer, see [AGENTS.md](AGENTS.md#putting-a-version-online) |
| Sign-in to Search Console | The owner's Google account | For asking Google to index pages |
| Sign-in to GitHub | The owner's GitHub account | For pushing, and for answers the owner approved |
| Photos of printed examples | The owner's [3D printing page](https://homesmartmesh.github.io/3dprinting/voronoi/) | Belongs to the website project |
