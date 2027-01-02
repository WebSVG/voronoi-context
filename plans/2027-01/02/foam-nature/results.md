# Results

## Foam between two plates

In dry foam, [simulated at Sandia](https://www.osti.gov/servlets/purl/1145990), one layer is made of hexagonal columns, two layers of Fejes Tóth cells, and from three layers on there are Kelvin cells between them. So:

- One layer is the same net on both plates, with a rod from corner to corner. That is our double net.
- With two layers every bubble still touches a plate. The back net is shifted by half a cell, and there is a third net in the middle.
- Whole bubbles start with the third layer.

`node source/gap.mjs` compares the area of the films for bubbles of the same volume. Flat films and ordered layers, so an estimate. The unit of the gap is the side of a cube as large as a bubble.

| Change | Gap | In cell widths of the net before | Of the net after |
| --- | --- | --- | --- |
| 1 to 2 layers | 1.31 | 1.49 | 1.06 |
| 2 to 3 layers | 2.27 | 2.43 | 1.98 |
| 3 to 4 layers | 3.16 | 3.25 | 2.81 |

[Jones and Cox](https://link.springer.com/article/10.1140/epje/i2011-11082-y) squeezed messy foam down to one layer and needed a gap close to 1 in the same unit. Only the summary was read. Ours has foam from 1.45 cell widths, because cells inside may be 0.8 widths apart.

## Settled seeds

`node source/settle.mjs`: the rule of `core/src/foam.rs` of that day (`START` 0.65, `ROOM` 0.8), rebuilt for a flat wall with 36 cells of the net, mean of 3 patterns. Settled means 25 rounds in which each inner seed moves to the middle of its cell. The net stays. All rows are in [data/settle.json](data/settle.json).

| Depth in cell widths | Small sides, today and settled | Spread of size | Whole bubbles |
| --- | --- | --- | --- |
| 1.45 | 30 %, 26 % | 24 %, 10 % | 8, 3 |
| 1.6 | 27 %, 24 % | 19 %, 8 % | 19, 12 |
| 2.0 | 27 %, 20 % | 17 %, 7 % | 32, 31 |
| 2.5 | 26 %, 19 % | 14 %, 7 % | 62, 57 |

A side is small when twice its area divided by its edge is below 0.15 widths. The price: at 1.45 there are fewer whole bubbles, a deeper wall would move inner cells instead of only adding some, and inner cells show on 3 % of the outside instead of 2 %. Measured on this small model, not with the engine, and not printed.

## Both ideas on a vase

Made with the engine, which was only read: [source/lab](source/lab/) gives it other seeds or other bars. Vase 130 × 150 mm, neck 78 mm, 200 cells of 16.0 mm, wall 26 mm deep, which is 1.63 cell widths. Foam starts at 23.1 mm there. The standard vase, 110 × 150 mm with a neck of 55 mm and 90 cells, needs 30.7 mm and has room for 25.4.

| Vase | Bar, rounding | Plastic | Whole bubbles | Windows inside | Spread of size |
| --- | --- | --- | --- | --- | --- |
| Today | 2 mm, 0.6 | 206 cm³ | 138 | 2573 | 20 % |
| Settled | 2 mm, 0.6 | 203 cm³ | 115 | 2685 | 9 % |
| Dry | 1.2 mm, 0.15 | 100 cm³ | 138 | 2825 | 20 % |
| Wet | 2.8 mm, 1 | 335 cm³ | 138 | 2278 | 20 % |
| Dry and settled | 1.2 mm, 0.15 | 99 cm³ | 115 | 2840 | 9 % |

All are closed. Dry makes the big difference, settled seeds are hard to see, and wet closes up near the neck. Nothing was printed.

To repeat: `cargo run --release --manifest-path source/lab/Cargo.toml -- <folder> 130 150 0.6 200 26`, then `node source/stills.mjs <folder>`. Set `CARGO_TARGET_DIR` to a folder in `.cache/`.

## 3D Voronoi in nature

Several sources could only be read as a summary or an excerpt of a search. Lines without a source come from general knowledge.

| What | How close | Source |
| --- | --- | --- |
| Reticulite, lava foam | Closest to our Foam: open cells, struts only, 12 to 14 sides, up to 98 % air | [EGU 2017](https://meetingorganizer.copernicus.org/EGU2017/EGU2017-14686.pdf) |
| Pomegranate | Seeds press each other flat. Kepler, 1611 | [MAA](https://old.maa.org/node/3406617), [HortScience](https://journals.ashs.org/view/journals/hortsci/46/6/article-p908.xml) |
| Squeezed peas | Hales, 1727, saw twelve sides. A repeat by Matzke found them irregular | [John Baez](https://golem.ph.utexas.edu/category/2008/08/this_weeks_finds_in_mathematic_30.html) |
| Plant pith | Nearly 14 sides on average | [Old cell studies](https://archive.org/download/biostor-275994/biostor-275994.pdf) |
| Fat | Weighted Voronoi fits, plain Voronoi is too strict | [Soft Matter 2024](https://pubs.rsc.org/en/content/articlehtml/2024/sm/d3sm01661g) |
| Metal grains | Exact only if all crystals start together and grow equally fast | [Grain growth](https://arxiv.org/pdf/1507.03379) |
| Galaxies | A model for the large picture | [van de Weygaert](https://arxiv.org/abs/0707.2877) |
| Apple, pear | Voronoi was tried, ellipses fit better. Air: 23 % and 5 % | [Fruit models](https://link.springer.com/article/10.1007/s11947-013-1127-3), [Planta](https://doi.org/10.1007/s00425-007-0504-4) |
| Honeycomb | Regular, two layers back to back | [IUCr 2025](https://journals.iucr.org/a/issues/2025/02/00/uv5034/index.html) |
| Sea urchin | Pattern of the knobs, 82 % match | [Study 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9363984/) |
| Skin, gut lining | A sheet, with scutoids where it bends | [Scientific American](https://www.scientificamerican.com/blog/observations/voronoi-tessellations-and-scutoids-are-everywhere/) |
| Inside of bones | Rods and plates, differs from the models | [Bone models](https://arxiv.org/pdf/2211.13036) |
| Bread, pumice, sponges | Similar look only | None |
| Basalt, dragonfly wings, giraffe, turtle | Flat Voronoi | None |

Soap foam itself is not exactly Voronoi: its films are curved, with [13.7 sides on average](https://www.osti.gov/servlets/purl/1465558) against about 15.5 for Voronoi cells by chance.

## Photos in page/pic

All from Wikimedia Commons, made smaller there. Foam: [André Karwath, CC BY-SA 2.5](https://commons.wikimedia.org/wiki/File:Foam_-_big.jpg). Reticulite: [J. D. Griggs, USGS](https://commons.wikimedia.org/wiki/File:Reticulite.JPG), and cork: [Robert Hooke](https://commons.wikimedia.org/wiki/File:Cork_Micrographia_Hooke.png), public domain. Pomegranate: [Gkm563](https://commons.wikimedia.org/wiki/File:Split_pomegranate_(Punica_granatum)_showing_ruby_arils_close-up_01.jpg), fat and pith: [Berkshire Community College](https://commons.wikimedia.org/wiki/File:Connective_Tissue_Adipose_(41066513194)_(cropped).jpg), CC0.
