# Objects and their seeds

Opened 2 January 2027. [State](implementation.md)

Outcome: the owner has chosen which objects the editor makes first, with their few sliders and where the seeds go. The owner answered on 2 January 2027. The building goes on in [object recipes](../object-recipes/plan.md).

The page is [Objects and their seeds](https://claude.ai/artifact/ULYZeEtvS1vBiNaUu4w3Gj), private to the owner. Its source is in [page/](page/), a plain page with pictures. `node source/pics.mjs` takes the pictures with today's editor.

## Families

One generator for each family, not one for each object.

| Family | Objects | Exact, with STEP | What is missing |
| --- | --- | --- | --- |
| Turned: a side line around the middle | Table shade, hanging lamp, tea light, LED candle cover, plant pot, vase, bowl, pen cup, foot massage roller | Yes, today | Names, own sliders, default seeds, closed rings, a rod through the roller |
| Box with rooms: the contents set the size | Battery crate that looks like a beer crate, pen holder, cosmetics organizer, electronics organizer | Can be, flat walls and round corners | A new generator: walls, rooms, floor, corners |
| Bent plate: one line seen from the side, pulled wide | Phone stand with a list of phones, a case and own sizes | Can be, flat pieces and round bends | A new generator |
| Free body | Rubber duck, animals, toys, artwork figures | Not at first, fine triangles | Cells on any surface, and the bodies |

## Turned objects, sliders and seeds

| Object | Sliders | Seeds at first |
| --- | --- | --- |
| Table shade | Height, bottom, top, belly, ring for the socket | Small below, so that the bulb doesn't dazzle |
| Hanging lamp | Width, height, opening | Even, closed ring above and below |
| Tea light | Height, width, 38 mm room inside | Small below. Starts with two nets |
| LED candle cover | Candle width (68 and 75 mm are common) and height, air around it | Small below, large above |
| Plant pot | Height, width, inner pot, holes below or none | Large and calm, closed wall |
| Bowl | Width, height, foot | Small at the foot, large at the rim |
| Pen cup | Height, width | Honeycomb, small enough to hold a pen |
| Foot massage roller | Length, width, height of the bumps, rod inside | Even. Each cell is a bump, always closed |

Lamps ask for the light instead of the inside: Clear is one net (72 % of the direct light gets out), Soft is two nets (47 %), Glow is foam (12 %). Measured on one shade with three patterns, [data/moods.json](data/moods.json).

## Boxes with rooms

| Object | The person chooses | Rooms | Seeds |
| --- | --- | --- | --- |
| Battery crate | AA, AAA, C, D, 18650 or own size, number across and deep | A round hole for each, 0.6 mm wider. Batteries look out by a fifth | In rows, a closed field for a label, two handles. No beer brand |
| Pen holder | Number of rooms, heights | Step down to the front | Tall cells, smaller below |
| Cosmetics organizer | Lipsticks, brushes, bottles | Slots of about 23 mm, tall rooms, a tray | Large cells that fade into a closed rim |
| Electronics organizer | Cables, sticks, cards, tools | A grid to fill | Honeycomb, closed near small parts |

Batteries in mm: AAA 10.5 × 44.5, AA 14.5 × 50.5, C 26.2 × 50, D 34.2 × 61.5, 18650 18 × 65 and up to 68 with a protection circuit ([Maplin](https://www.maplin.co.uk/blogs/expert-advice/battery-sizes-and-types)).

## Phone stand

Slot is the phone, the case twice and 1 mm. The foot reaches 28 mm further back than the middle of the phone. Phones in mm, read in search results on 2 January 2027, **to be checked at each maker before they go into the editor**: Galaxy S26 149.6 × 71.7 × 7.2, S26 Ultra 163.6 × 78.1 × 7.9, iPhone 17 Pro Max 163.4 × 78.0 × 8.75, Pixel 10 152.8 × 72 × 8.6, Fairphone 6 156.5 × 73.3 × 9.6.

## Animals

Seeds follow the body: around the wing like feathers, small around the eye. Two ways to the body: **A**, our own animals from a few round parts, parametric and free of rights. **B**, people bring an STL and paint where cells are small. Recommended: A with one rubber duck as a trial. B then uses the same work.

## Decisions

| Question | Recommendation | State |
| --- | --- | --- |
| Order | Turned objects, battery crate, phone stand, with the duck as a trial beside it | Go ahead as experiments, owner, 2 January 2027. Built as [recipes](../object-recipes/plan.md), the phone stand is missing |
| Animals | A first | Owner, 2 January 2027, in [their own plan](../animal-collection/plan.md) |
| First turned objects | Table shade, hanging lamp, candle cover, plant pot, bowl | Built, with pen cup and massage roller |
| Direction | Artistic, load is no goal | Owner, 2 January 2027 |
| Light or Desk first | Any order | Owner, 2 January 2027 |

Foam from simulations and photos, and Voronoi in nature, are in a thread of their own.

## Exit checks

- The owner has answered the three open questions.
- The first family has a plan of its own.
