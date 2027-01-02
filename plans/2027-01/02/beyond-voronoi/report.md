# Report: algorithms beyond Voronoi

2 January 2027. Measured on the owner's laptop, unless a source is named. [Plan](plan.md)

## The algorithms

| Algorithm | Vector | Where it goes | Source |
| --- | --- | --- | --- |
| Triangles, the same seeds joined | Exact | Surface, flat or around, ball | [NASA handbook on triangular ribs](https://ntrs.nasa.gov/citations/19730000395) |
| Star patterns, one angle | Exact | Flat, around in whole numbers | [Kaplan 2005](https://cs.uwaterloo.ca/~csk/publications/Papers/kaplan_2005.pdf) |
| Load lines | Formula in simple cases, else they rest on a calculated load | Parts with a known load | [Volumetric Michell trusses](https://arxiv.org/pdf/1810.00706) |
| Sunflower spiral | Exact | Plates, bowls, vases | [Vogel's spiral](https://mathworld.wolfram.com/VogelSpiral.html) |
| Round holes in many sizes | Exact | Flat | none |
| Turning squares | Exact | Flat, for bending | [Grima and Evans 2000](https://link.springer.com/article/10.1023/A:1006781224002) |
| Tiles that never repeat | Exact | Flat only | [One tile, 2023](https://arxiv.org/abs/2303.10798) |
| Gyroid | Formula | Any body | [Gyroid to STEP with a known error](https://arxiv.org/abs/2405.07946) |
| Bone, a sum of waves | Formula | Any body | [Kumar and others 2020](https://www.nature.com/articles/s41524-020-0341-6), a related method |
| Veins | Grown, then exact | Surface, or between fixed places | [Space colonization](https://algorithmicbotany.org/papers/colonization.egwnp2007.pdf) |
| Coral | Grown, then formula | Its own object | [Real coral models](https://pmc.ncbi.nlm.nih.gov/articles/PMC1634949) use a field of food, ours doesn't |
| Folded edge | Grown, then exact curves | Rims | [Floraform](https://starts-prize.aec.at/floraform) |
| Two substances | Grid | Raised pattern on a wall | [Pearson 1993](https://arxiv.org/abs/patt-sol/9304003) |
| Shaping by load | Grid | Guide for seeds | none |
| Seashell | Formula | Its own object | [Raup's four numbers](https://mun.ca/biology/scarr/Raup_model.html) |
| Folded vase | Exact | Its own object | [Kresling origami](https://arxiv.org/pdf/2008.07421) |

Sources were mostly read as summaries and abstracts. How striking something looks and how much work it is are Claude's judgement.

## Exactness

A formula becomes patches: each is one cubic surface through 16 places that lie on the formula. Neighbours share their border, so nothing is cut or joined. OpenCascade reads each of these files as one valid solid.

| Trial | 99 % within | Worst place | Faces | Size |
| --- | --- | --- | --- | --- |
| Star panels, 30, 45 and 60° | exact | | 366, 726, 726 | 0.3, 0.6, 0.6 MB |
| Triangles on a vase, 154 cells | as today's nets | | 1,774 | 3.5 MB |
| Folded vase | exact | | 263 | 0.2 MB |
| Seashell | 0.0025 mm | 0.0036 mm | 2,712 | 3.8 MB |
| Gyroid net, ball of 40 mm, steps of 1.5 mm | 0.0099 mm | 0.15 mm | 2,534 | 3.5 MB |
| The same, steps of 1 mm | 0.0015 mm | 0.031 mm | 5,822 | 8.2 MB |
| Coral, 117 branches | 0.082 mm | 0.14 mm | 4,552 | 6.4 MB |
| Bone, ball of 40 mm | 0.012 mm | 0.46 mm | 3,750 | 5.3 MB |

Found on the way:

- "Valid" in OpenCascade doesn't notice skins that pass through each other. Compare with the formula as well.
- **Gyroid as a wall** gave no clean solid, from 1.5 down to 0.6 mm steps. Places where two skins pass through one square of the starting grid are the cause. Bone has the same problem, and only some random starts are free of it.
- **Coral** is built from a ring at both ends of each branch and a hull at each joint. Patches go wrong where branches meet at less than about 45° or are too short.
- Cell centres on the corners of a honeycomb make triangles on a vase with today's engine. Their height must fit their width, otherwise small extra bars appear. For seeds moved by hand, the engine needs the outlines of openings.
- Two substances: squares of 1 mm instead of 1/3 mm move the edge by 0.37 mm (half of the places), squares of 1/2 mm by 0.08 mm. With 30 % plastic, two of three variants fell into 8 or more pieces.

## Printing

Calculated on the trial files, not printed. "Hangs over" is the share of the skin that faces down flatter than 45°, without the bottom. "Nearly flat" is less than 20° from level.

| Trial, standing as built | Hangs over | Nearly flat |
| --- | --- | --- |
| Folded vase, star panels lying flat | 0 % | 0 % |
| Triangles on a vase, level bars | 8.8 % | 8.0 % |
| Today's Voronoi lamp shade, for comparison | 16.3 % | 7.7 % |
| Coral, bush and table | 8.7 and 14.5 % | 1.3 and 2.8 % |
| Coral fan, standing | 1.5 % | 0 % |
| Seashell, standing and in its best position | 18.7 and 11.3 % | 5.5 and 2.1 % |
| Gyroid net in a ball | 12.4 % | 1.7 % |
| Bone in a ball | 18.6 % | 3.8 % |

The round corals and the seashell also have places that start in the air, so they need support in every position tried. The standing fan has none, but its file still has wrong patches.

Share of bar length flatter than 45° on an upright wall: about half for Voronoi and for its joined seeds. Triangles and 60° stars with one bar upright, 1.8 times as tall, have none. Stars at other angles keep 23 to 29 % at that height, except 30° turned by 90°, which also has none. [overhang.mjs](source/overhang.mjs), [lean.mjs](source/lean.mjs)

## Stiffness

A side note since load is no goal.

Share of the stiffness of full plastic, averaged over all directions. A repeating piece without a rim, calculated, not printed. [Numbers](data/results.json)

| Flat, 30 % plastic | Stiffness | Compared with Voronoi |
| --- | --- | --- |
| Stars at 30°, the same as woven triangles | 0.119 | 2.7 |
| Triangles | 0.117 | 2.7 |
| The Voronoi seeds, joined | 0.110 | 2.5 |
| Stars at 38°, 45° | 0.104, 0.071 | 2.4, 1.6 |
| Honeycomb | 0.046 | 1.1 |
| Voronoi, even | 0.044 | 1 |
| Squares | 0.043, from 0.011 to 0.169 | 1.0 |
| Veins with loops | 0.028 | 0.6 |
| Stars at 60°, 72° | 0.027, 0.014 | 0.6, 0.3 |
| Honeycomb bent inwards | 0.007 | 0.15 |

Theory for thin bars gives a third of the share of plastic for triangles, 0.1, so the calculation fits. Squares of 0.25 mm. With 0.5 mm the thin bars of the stars came out up to 70 % too stiff.

| Body, 25 % plastic | Stiffness | Compared with foam |
| --- | --- | --- |
| Gyroid as a wall | 0.093 | 1.6 |
| Triangles in space (octet) | 0.073 | 1.2 |
| Gyroid as a net | 0.061 | 1.0 |
| Foam with round rods on Voronoi edges | 0.059 | 1 |
| Bone without a grain | 0.013 | 0.2 |

With 40 % plastic, bone with its grain along the load reaches 0.256, the foam at its best 0.169. Across the load the bone has 0.025, the foam 0.150 on average. The editor's own foam has flat walls and was not part of this test.

## Without an outer shape

The coral kept 114 to 121 branches and nearly the same size when its angle went from 48 to 52°, so its sliders are calmer than expected. Single branches still move.

## Not tested

A print, a CAD program, strength until it breaks. The corals have a round foot. The turns of the seashell keep a gap of 0.4 mm, in real shells they touch.
