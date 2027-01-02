# Algorithms beyond Voronoi

Opened 2 January 2027. [State](implementation.md), [report with numbers and sources](report.md)

Outcome of this plan: the owner knows which algorithms besides Voronoi are worth building, and in which order. **Research only.** The owner wants to discuss before anything changes in the editor or the engine.

The page is [Shape algorithms beyond Voronoi](https://claude.ai/artifact/2KQ6aXD6byxdewsKKV9QXr), private to the owner. Its source is in [page/](page/). `node page/build.mjs <out.html> page/data.js` puts it together.

## Decided

**Parked.** Owner, 2 January 2027: "yeah, let's pause the non voronoi formulas, it's quite hard and need a lot of thoughts and research. Let's park it and focuson voronoi, and the paramteric 3d objects infrastructure." None of the steps below is planned. The order is Claude's proposal, not a decision.

**Load is not a goal, the direction is artistic.** Owner, 2 January 2027: "forget load, we're more in artistic areas".

## What the owner asked

- A survey apart from the one on objects and interiors, before any work on coral.
- Algorithms between mechanical use and artistic look: triangles, bone, coral and others.
- They must be computable as vectors, with endless precision or almost.
- Parametric objects are there, and the algorithms transform them.
- An idea, not sure if it makes sense: the algorithm makes the whole object, without an outer shape given before.

Popular objects, parametric generators and the interiors of Voronoi belong to the parallel plan on shape generation.

## Answers

| Question | Answer |
| --- | --- |
| Can they stay vectors? | 11 of 16 yes, 3 grow in steps and are formulas afterwards, 2 need a grid |
| Which come first? | Ranked by look, exactness and printing, as the owner asked on 2 January: stars, folded vase, seashell, coral, gyroid. Stiffness is only a side note |
| How do they transform an object? | Through its surface, its inside or its fixed places. Each algorithm needs one of the three |
| Without an outer shape? | Yes. Seashell, folded vase and coral are their own rule. To be useful they need fixed places: a foot, a ring, holes |

## Proposed order

| Step | Why | State |
| --- | --- | --- |
| 1. Star patterns with one angle | Strongest look for little work, exact, flat pieces need no support | Proposed |
| 2. Folded vase, then seashell | First objects that are their own rule. The folded vase has no overhang | Proposed |
| 3. Coral with fixed places | Strongest look of all. Start with a fan, which hangs over by less than 2 %. Crowded joints, a flat foot and support for round ones are open | Proposed |
| 4. Gyroid as an object or an inside | Same patches as coral. The wall form has no clean export yet | Proposed |
| 5. Triangles from the same seeds | Little work, every design stays usable, quieter look | Proposed |
| Later: spiral seeds, bone | | Proposed |
| Not as geometry: two substances, shaping by load. Load lines dropped with load as a goal | They need a grid. They may steer seeds and bar widths | Proposed |

## Exit checks

- [x] The algorithms are compared, with sources.
- [x] Exactness, file size and stiffness are measured where I could.
- [x] The owner has chosen what comes first, or said not now: not now.
- [ ] Each chosen step has a plan of its own.
