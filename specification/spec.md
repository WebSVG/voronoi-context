# What the editor does and must stay

Accepted behaviour, with the reasons the owner gave. A change to it starts with a plan in [plans/](../plans/README.md), and this page is updated in the same change. How the code is built is in [architecture.md](architecture.md), and the exact corners are in [corners.md](corners.md).

## Goals

- Improve the editor itself first. Plugins are put aside until later.
- Do not touch the old editor while building. Then replace it in the same repository, which has the popularity.
- Full clarity on the change, and on where the code is stored, before any work starts.
- Keep it a simple web app that opens right away and shows everything that can be done.
- Fix what was a struggle: adjusting the area size, real measures (inch and cm) if SVG export allows it, and the grid of controls that felt archaic. All controls were meant to be exposed.
- Think about it functionally: how it works and what it is used for. Look at 2 or 3 mock-ups before choosing.
- Frontend only. No backend unless justified, and no login unless a very valuable feature needs it. Sharing and other extras come little by little, designed carefully.
- Always free, with no ads. Grow like a startup, with plugins for official tools.

Working assumption, not confirmed: when a choice must favour one audience, makers (laser, CNC, 3D printing) come before graphic designers. Most of the collected [stories](../research/user-stories.md) come from them.

## Principles of the interface

- **Not everything at once.** Every function stays reachable, but showing all of them together would overwhelm people. Rare functions, such as relaxation, are harder to find and never disturb the standard flow.
- **What you see is what is saved.** Sizes are real sizes, and settings are named after what they change.
- **Nothing moves on a click.** Controls that don't apply stay visible but grey.
- On and off choices are checkboxes.
- The strong side of this project is the exact geometry of shapes for vector work. Nothing approximate is delivered as exact.

## Panel

- Sections with shortcuts on the edge. They start open, because scrolling is easy, and people may close them. The shortcuts show which sections are on screen, and each one is tied to its section by a background shade. Two soft shades alternate.
- "Try next" shows pictures of next patterns. "More" follows it with the rare functions.
- **"Make"** is the section with Frame, Pieces, Both and Lines, as plain buttons without pictures. "Fill" was considered. It means the colour inside a shape in drawing programs, so people would look for colours there. The Make icon shows separate pieces.
- **Two modes and no more:** controls at the side, or below the drawing. Below it, the shortcuts are tabs and one section is open at a time over the full width.
- **The window chooses the mode, a click wins:** narrower than 1.25 times its height means below, otherwise at the side. Only a choice against the window is stored, in the browser. A click on the mode that suits the window makes it automatic again, so no third setting is needed.
- **Resize grips:** small grey bars at the right and at the bottom. There is no diagonal one.

## Small screens

- Upright phones and tablets give 54% of the height to the drawing, and one row of buttons, with icons on phones. Phones held sideways have narrow controls at the side.
- A phone starts with 25 cells on 150 × 150 mm when upright, and with 30 cells on 200 × 120 mm sideways. The square was Claude's choice, because it uses the larger area. Tablets and computers start with 60 cells on 200 × 120 mm.
- Cell centres are at most 5.5 pixels wide on phones instead of 8, and down to 3 where cells are small, on every screen.
- Two fingers zoom and move the view. **Fit**, or zooming out, shows everything again.
- Cells can be edited by touch. Move drags a cell. Add and Remove show the change while the finger is down and do it when it lifts. A second finger, or sliding off the pattern, cancels.

## Cells

- The cell centres are shown by default, as blue dots in a black ring. The switches "Cell centres" and "Cell borders" are the first line of the section Cells. They are not in Make, because they are a help on the screen and not part of the saved file. The borders stay off by default, because the dots are enough.
- **Add** always shows the new cell in blue under the mouse, and a click adds exactly that. **Remove** shows the cell that will go in red, **Move** the cell under the mouse in blue. Each has its own mouse pointer.
- Evenness starts at 1. Older links and saved designs keep the evenness they were made with.
- **Tool diameter** sits below Roundness. No corner gets tighter than the tool, cells it does not fit in are left out and counted, and 0 means no tool. A tool locks the lower part of Roundness. See [corners.md](corners.md).

- **Follow the outline** is one checkbox, without a number for sampling. Small cells stand in rows along the edge and around holes, larger ones inside, and a mirrored outline gets a mirrored pattern. It is off at the start. Evenness, Smaller cells at and Relaxation are grey while it is on. The work has a fixed limit inside, because a setting for it is hard to understand and could block the app.

## Outline and shape library

- **Choose by picture** is the first section, before Size, apart from the classic controls. It has three buttons: Pattern (cells and colours), Shape (the outline) and Ready designs (everything). Each has a teaser of one line and four small pictures. Patterns and ready designs change on each visit, so that people expect many. Shape always shows butterfly, cat, owl and heart. Patterns are shown there as plain squares and shapes without a pattern. Narrow controls show three.
- Each button opens a page over the whole screen: a wall of cards with a picture, a use and a description. **No side or larger preview,** because it makes the examples smaller. One click takes a card and closes the page.
- The pictures show the result on the user's design: each pattern on the current outline, each shape with the current cells placed anew. Ready designs can't, because they bring their own, and the page says so.
- A pattern can be taken as cells and colours, only cells, or only colours.
- The section Outline has the four simple outlines, then Import and **Reset all**. Reset all brings back the first outline and all first settings, only the unit stays. Undo brings the design back. Import is on the page Shape too.
- **A new outline gets new cells.** They are placed again and not only cut. A pattern stays on and is placed again too.
- **Patterns** use real cell shapes and don't use cells as pixels. They never change outline or size. One thing places the cells at a time: a pattern, Follow the outline, or Smaller cells at.
- The page Ready designs shows all designs in four groups, each with a title, an idea for use and a short story. A click loads the whole design, and Undo brings the old one back.
- Only designs where the cells add something: they match the outline or have an order of their own. No small regular cells that are only placed, and nothing too edgy. Six designs are there in two versions.
- Each design has a reference that never changes, because links use it.

## Look

- **Same look as the classic editor at the start,** so that its users feel at home: Pieces is the default, in the classic violet `#d3cfdd`. Links made before this change still open as a frame.
- **Blue theme.** The colours are in the first lines of `app/style.css`. The pictures of the guides get theirs from `app/guide/make.mjs`.
- **Light, Dark or System,** with System at the start. One small button beside the user guide goes through the three and shows one icon, the current setting, dark on a light bar and light on a dark one. From System, the first click goes to the look opposite to the system's, the next to the other one, and the third back to System. The browser remembers the choice, and the guide page follows. The cells keep their colours in the dark theme.
- **What you see is what is saved.** The drawing has no shadow and shows only the parts in the file, on a clean surface. A frame has empty openings, pieces have nothing between them, and **Both** shows the two together.
- **Cells carry the colours,** one or a palette of up to six. The frame has one colour in contrast to the background, dark in the light theme and light in the dark one, until a colour is picked. Lines have no colours. Older pieces with a frame colour open as Both.
- **A ready design can give each part of its outline a colour,** such as the wings of the butterfly: orange above, yellow below, or give areas of one outline a colour, such as the shell of the turtle. They stay when the cells change, and end with another outline. Links from before keep their colours.
- **Icon:** white cells in a blue frame, readable on dark and light browser tabs. Also as `favicon.ico`, and as `app/icon-180.png` for the home screen of a phone.

## Guides and links

- **User guide** has a button with a book icon next to the title. It darkens the page and shows one function at a time, with pictures. It opens only on request and never by itself. The highlights fit both modes, and a step shows how to change the mode. The long guide is a page of its own, `app/guide.html`, linked from the last step.
- Guides use moving pictures where a function changes something, drawn with the engine by `app/guide/make.mjs`. They stand still for people who switched off animations.
- **Star on GitHub** opens the repository. The last step of the guide mentions it too. No automatic star and no reward for one, because [GitHub's rules](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) forbid both.
- **Classic editor** stands beside it. Both are at the bottom left of the drawing when the controls are at the side, and beside the user guide when they are below.
- Links open in a new page and show an arrow.
- Printed examples are at https://homesmartmesh.github.io/3dprinting/voronoi/ for now. If that page moves, change the link in `app/guide.html`.

## Files

- SVG and DXF have the real size. An SVG states the size in mm and uses coordinates that are right at 96 dpi. DXF is in mm. Corners are true arcs in both.
- An SVG of pieces keeps the colour of each cell. An SVG of both also has the frame as one shape below them (`id="frame"`). An SVG of lines is always black. DXF has no colours.
- SVG import reads groups, layers, transforms, basic shapes, several shapes and holes.
- Links and design files keep a design. Seeds of the classic editor still open.
- **Displacement and turbulence** are in a picture mode that switches CAD export off.
- A drop without a file shows a message.

## 3D page

On Firebase too since 1 January 2027, with objects, the new menu, the cut and the full-page export.

- **Objects:** the cells become a flat piece, a vase or a lamp shade. An object is a formula with four sliders and a wall. Surfaces: open net, pebbles, raised bars, hollows. Form and Highest place belong to a flat piece only and are not shown for an object.
- **Objects as recipes** are a trial on the GitHub copy since 2 January 2027: 12 groups such as hanging lamp, bowl, battery crate and organizers, with 68 starting forms. Each shows three to five sliders first and folds the rest. Round objects can also be oval or have corners, waves or petals, and twist. STEP is for round objects, the others save 3MF and STL. See [the plan](../plans/2027-01/02/object-recipes/plan.md).
- **Wrapping is the only step that loses something.** Decided by the owner on 1 January 2027. Around a vase or a lamp shade the centres of the cells come first and the cells are made from them, so there is no line where the ends meet. Free cells and patterns are placed anew, with a whole number of cells in each row. Cells placed by hand go along as far as they fit, and others fill the gap. The page says this where the user chooses the object.
- **After that, 2D and 3D hold the same centres.** Going back and forth changes nothing. Only centres go between the two, never outlines of cells, and each side makes its own cells from them.
- **2D shows the object laid flat,** as a whole drawing and not as a smaller editor. Its size is that of the sheet: the width goes once around the widest place, and the height follows from keeping the angles, so it is higher than the object. SVG and DXF have this size. The page also names the size of the object. The left and right side are dashed and joined, and a cell can be moved across them. Another size in 2D is another size of the object, within its limits. Outer rim, tool and picture effects count only for the sheet. An outline belongs to a flat piece, so choosing or importing one, or a flat ready design, ends the wrapping and the page says so.
- **The flat drawing from before is kept** and comes back with the flat piece, with the bars and colours of now.
- **2D shows an object in the colours of 3D,** on the page and in the SVG. An open net is laid flat as its bars, and its cells are openings. The bars of a net and of foam carry the colours, from the foot to the top: those of the drawing or its pattern, or those of low to high. One colour for all bars is a choice of its own. This only follows from the design and changes nothing in it. A closed surface shows its cells too. This is set when a drawing is wrapped or the surface changes, and somebody can still choose Pieces, Both or Lines. The colours of the cells stay in the design: they show on a closed surface, and with the flat piece. A DXF has no colours.
- **Another size of an object** never changes the cells silently. Under the sizes people choose what happens, and a line says how many cells there are and how many were added or removed since the page was opened, also when it is none. Going back to an earlier size usually brings the same cells back, but that is no promise.

| Change | Cells | Why |
| --- | --- | --- |
| Height, widest place, neck, belly, top, bottom, with **Same cells** (first setting) | Same centres at the same place on the sheet, they stretch with the surface | Nothing comes or goes by surprise |
| The same sizes with **Same cell size** | As many for each square cm as before. New ones go where there is most room, the last ones go first, the others stay | The look stays as dense on a larger object |
| The same, when a pattern such as the honeycomb places the cells | The pattern is placed anew with as many as fit | One more cell would break its order |
| Wall, depth, bar width, roundness, surface, colours | Same centres | They do not need others |
| Number of cells, evenness, pattern, new cells, cell sizes | Placed anew. Cells placed by hand stay when only the number changes | That is what these settings are for |
| Vase to lamp shade | Placed anew, cells placed by hand keep their place on the sheet | A new wrapping |
| Between 2D and 3D | Same centres, always | The one firm promise |

- **The library is the one way to finished objects,** a trial on the GitHub copy since 2 January 2027. It replaces the page Turn 2D into 3D, which Firebase still has. A wall of pictures, with picture tabs and filters that can each be cleared from the top. A card opens before it is used, and checkboxes say what to take from it: form and size, cells, surface, colours. What is not ticked stays as in the user's design. When own flat cells go around a form, a short moving picture shows it. See [the plan](../plans/2027-01/02/library-scale/plan.md).
- **What doesn't go with the design as it is stays in sight, in grey,** and a tap asks. Only a flat rectangular panel can be wrapped, so another outline first becomes a panel. 2D shows flat pieces and round objects. For an animal, a box or the ball it offers a flat panel. One Undo brings each back.
- **Ready-made and adjusted are kept apart.** A style sets cells, bars, surface, depth, wall and colours, and keeps form and size. A form of the same family sets the sizes and the outline from above, and keeps the rest. After a change by hand both say "adjusted".
- **A flat piece on that page** has width, height, floor, raised rim, form, bend, and climb when a highest place is set. Form, bend and climb are in the menu too. They are the same settings, and both places say so. The total height is grey and says what it comes from. The outline stays in the menu.
- **A design of the library opens on the page Form and size** before it is used. "Use this design" works at once, and Back goes to the same place on the wall. Nobody has to change anything.
- **Measures on the cut:** the object is open along its middle, and a drawing with a 10 mm grid, all measures and dots to pull lies on the cut. It belongs to the object and turns with it, and the user turns freely. Drawing and object are painted in the same frame, and a slow calculation means fewer pictures, never a drawing that runs ahead. A magnifier shows the wall or the skin. When the size that is changed is badly visible from where the user looks, it gets lines of its own for 3.5 seconds: a ring for a width, an outline for a height. Whole object closes the cut.
- **No grid.** The triangles follow the formula, and the largest error is a setting in mm. Every mix has to be closed.
- **Depth** is a slider under Surface, for the open net: the space behind the first net in mm. 0 is one net, from 1 mm two nets joined at every bar, and when whole cells fit, touching neither side of the wall, it becomes foam. That is about 1.45 cell widths, more with thick bars. Owner, 2 January 2027: "foam only when a cell appear in depth". The outside keeps its cells all the way. The page says what it is now, where foam begins and how much room there is. It never gets more than fits.
- **Auto** under Depth is on at first and does the above. Without it people choose One net, Two nets or Foam themselves. One net then gets thicker with the depth. The slider stops where the choice cannot be made, and the page says why. Foam starts at the same depth as with Auto, never shallower. An older design with shallower foam gets that depth, or two nets where it does not fit. Where a choice does not fit at all, the page says so and shows what Auto makes. The three choices are always there, greyed while Auto is on, with the one Auto made marked. Nothing moves when Auto is switched.
- **Foam from nature** is a trial on the GitHub copy since 2 January 2027: soap foam, lava foam, plant pith and milk foam, as pictures under Style. Each sets cells, bars, depth and colours on the person's own object, so that whole cells fit. All foam has windows in its flat rims. See the [plan](../plans/2027-01/02/foam-nature/plan.md).
- **Foam ball** is an object too: open cells fill the whole ball. Sliders: width 40 to 160 mm, skin, cells 12 to 250, bar width 1.2 to 5 mm, evenness, roundness. Surface only holds the foam styles, and patterns and Double net do not show for it. The bars have one colour, or change it from low to high. The page says that the ball has no flat foot.
- **Animals** are a trial on the GitHub copy since 2 January 2027: twelve of one collection, each with a slider from closed to fully Voronoi, turning into any other, and a disk underneath for an NFC tag that can be switched on. STL and 3MF, no STEP. See the [plan](../plans/2027-01/02/animal-collection/plan.md).
- **The menu is a list with one open section at a time,** and Export is the last of them, a section like the others. Ready designs, Cells and Bar width are always in sight. With the controls below the drawing, the sections are tabs. Every slider has a field for an exact number, always. Limits in the [menu model](menu-model.md).
- **The cut** opens the shape along X, Y or Z, with a slider. Z always takes away the top and keeps the foot, from every view. X and Y take away the half that faces the user. A button beside them shows the other side, and pressing a direction again changes nothing. It never changes the files.
- **Export** shows every format in the menu as a close-up, in colour where the file keeps colours, with its kind, points and file size. All of them lead to a full page with the formats side by side: what is kept, partly kept and lost, close up or whole. The design is one of the columns, marked as a custom format. STL, 3MF and Design can always be saved. STEP is there for every surface, around an object and on a flat piece. Only raised bars and hollows with the highest place Around or Inside have no formula: the page then says what to change. 3MF and STL come from the same formulas, so the largest error is a free setting everywhere else.
- **Our objects and the ready designs in 3D are CC0,** with a link where they are offered. The code is MIT.
- **2D and 3D are two views of one design.** A change in one shows in the other, and undo goes on across both. The design file and the link hold the 3D settings too.
- **A design is made of parts that combine freely:** object, shape, pattern, relief, highest place, form, colours. Each is swapped alone and the others stay. The [table of what combines](../plans/2026-12/31/ready-3d/plan.md#how-the-parts-combine) is the rule.
- Reliefs: raised, blocks, pebbles, facets, hollows. Forms: flat, bowl, dome, arch, fold, wave. Bars are at least 0.6 mm wide, so that every solid is closed.
- Choosing by picture works as in 2D. Pictures of shapes and patterns are the user's own design in 3D. 27 ready designs, taken whole or only their object, relief and form.
- The page says when a shape is not closed.
- **Lift all cells** puts every cell on a straight foot of its own outline, so the solid stays closed. Not for Raised and Hollows.
- Buttons on the picture: dragging turns or moves the shape, zoom out and in. The mouse wheel and two fingers always zoom. Reset brings the shape back.
- **2D and 3D are one button with two halves** beside the user guide, on both pages. The filled half is where you are.
- Nothing in the top bar moves or flashes while 2D or 3D opens.
- Colours from low to high are the same in 2D and in 3D, and always show something, also on a level piece.
- All 3D calculation is in Rust and runs as WebAssembly in one background worker. Up to three more make the pictures for choosing, see [the comparison](../plans/2026-12/31/going-3d/speed.md#pictures-for-choosing-a-shape). No server, and the same version for everyone.
- The top bar is that of the 2D editor: every shared button has the same place and size. Front, Side and Top stand where 2D has Move, Add and Remove.
- Undo and redo, one step for each pull of a slider. A guide in eight steps. The controls are beside or below, and 2D and 3D share that choice.

## Compared with the classic editor

The classic editor stays online for good under `/classic/`, unchanged. Not carried over: cutting cells sharply at the outline, and the "walls stick" choice. What became of each control is in the plan of the [new editor](../plans/2026-12/26/new-editor/plan.md#what-happens-to-each-old-control).
