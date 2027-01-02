# A collection of animals in a style of our own

Opened 2 January 2027. [State](implementation.md), [survey and numbers](results.md)

Outcome: the owner has chosen the style, the first animals and the sources. All twelve animals are on the GitHub copy since 2 January 2027, for the owner to try.

The page is [Animal collection concept](https://claude.ai/artifact/4ygZ26u8NEFDueeG4Tby73), private to the owner. Its source is in [page/](page/).

## Decided by the owner, 2 January 2027

- The style stays as it is. It is **one collection of several**: later ones may have another style and another precision, so both belong to the collection.
- Instead of closed or open: a **slider from closed to fully Voronoi**. Claude's reading: openings spread over the body first and reach the face last. It starts with a closed face and an open body.
- Changing one animal into another goes in.
- "Deploy" means the GitHub copy. Firebase needs its own OK.
- Duck, turtle and elephant first, then the other nine.

## A disk for an NFC tag

Wish of the owner, 2 January 2027: a disk under every animal, so that an NFC tag of 25 mm can be stuck there.

- It can be switched on for every animal. 30 mm wide and 2 mm high at first, both can be changed, the height down to 1 mm.
- Closed and flat underneath. The openings never reach it. It sits on the ground between the feet and is one piece with the animal.
- Where the animal is too small for it, the page says so and the disk keeps its size.
- The whale comes right after the first three, because the owner has an NFC project with a whale.

## How it is built

- `app/animals.js` in WebSVG/voronoi: the collection as data. Each animal is a list of named round parts, so any two can be mixed part by part.
- `core/src/body.rs`: any body made of round parts as one formula, its cells, and a closed solid for STL and 3MF. It knows no animals.
- In the page an animal is an object with recipes, like the other objects. How it works is in `3d/README.md` there, under Animals.

## What we propose

| Topic | Proposal | State |
| --- | --- | --- |
| Way | A generator of our own, in the spirit of "two curves make all root shapes". One list of numbers for each body plan, the same style sliders for all | Yes, owner |
| Number | 12 at first. Four legs: elephant, giraffe, cat, bear, fox, rabbit. Birds: duck, owl, penguin. Swimmers and shells: turtle, whale, fish | Yes, owner |
| First to be built | Duck, turtle, elephant, one for each plan | Yes, owner |
| Style | Calm face, open body. Head, feet, beak, ears and tail closed, cells from the neck on. One bead as the eye, no mouth, short legs, soft joints, sizes brought closer together | Yes, owner |
| Seeds | Both sides mirrored, small at the neck, large on the back, plus one pattern for each animal: plates, feather rows, scales | Yes, owner |
| Precision | Loose as an animal, exact as an object. Triangles from the formula first, STEP later | Proposed |
| Input | No outside models in our objects. CC0 silhouettes, bones and museum photos only to measure and to learn | Proposed |
| Database | Recipes of numbers, CC0, with their sources noted beside them | Proposed |

## Style sliders

Head, Roundness, Legs, Softness. They act on all animals at once. 1 is the proposal, the owner may name other values.

## Exit checks

- [x] The owner has answered the three questions.
- [x] Duck, turtle and elephant on the GitHub copy, one closed solid at every tested place of the slider.
- [x] The other nine.
- [ ] The owner has tried them.
- [ ] One animal is printed, with a tag under it.
