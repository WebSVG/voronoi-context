# Exact foam in curves, imported models, parameters and licence

1 January 2027, after the owner chose way A. Everything marked "tried" ran on the owner's laptop. [Plan and decisions](plan.md), [first report](report.md)

## Foam in curved shapes

Tried. Every edge belongs to exactly two faces. OpenCascade reads each as one valid solid, PrusaSlicer 2.9.8 as one closed part.

| Solid | Cells | Windows | Faces | STEP | Volume | PrusaSlicer |
| --- | --- | --- | --- | --- | --- | --- |
| Ball, 70 mm | 60 | 285 | 4,513 | 7.5 MB | 38,160 mm³. Counting 900,000 places gives 38,135 | 16 s |
| Wall of a vase, 80 mm high | 159 | 510 | 9,037 | 43 MB | 52,282 mm³. No independent check | 80 s |

- **Ball:** only planes, cylinders, cones, pieces of a ball, lines and circles. The sides of the outer windows point to the centre of the ball. So their straight sides are planes and their round corners are cones.
- **Wall:** the foam is made in a flat slab that closes in a ring, then bent around the vase. Corners and neighbours stay the same, and every flat side becomes one smooth spline surface. This fits the slider from Skin to Foam, because the depth is simply the thickness of the slab. The foam gets finer where the vase is narrow, and the bars keep their thickness.
- **The file was 43 MB, now it is 17 MB,** or 3.9 MB with gzip. OpenCascade reads it as one valid solid of 52,292 mm³, PrusaSlicer as one closed part in 41 s instead of 80 s. Three changes: bent lines and faces get only as many pieces as it takes to stay within 0.001 mm, the same place is written once, and the sides of the windows go straight from one side of a bar to the other.
- In the wall, 11 of 170 cells were too small for a window and stay solid. A closed hollow would trap resin or powder.

## From triangles to formulas

![The way back](diagrams/rescue.svg)

**Proven for machine-like objects, open research for free shapes.** The owner's idea, compare and refine until it fits, is what the programs do.

### Tried

| Model | Result |
| --- | --- |
| Vase, 11,712 triangles, turned in space | The axis is found. The curve differs by 0.76 mm with 2 pieces, 0.055 with 4, 0.003 with 8, 0.0002 with 16. Under a second |
| The same with noise of 0.05 mm | 8 pieces reach 0.09 mm. Below the noise nothing fits, as it should be |
| Machine part, 3,364 triangles, with holes, countersinks and a hollow ball | 18 exact faces, 38 kB, one valid solid. 22,656.007 mm³, and the original has 22,656.004. Holes of 2.5000 mm radius |
| The same with noise of 0.02 mm | With 0.05 mm allowed, 98.9 % of the surface is known, but one face is not, so there is no solid |
| Bumpy stone | Nothing known, even with 0.5 mm allowed |

What the trial taught:

- **Corners are not enough.** A round boss was first taken for a ball, with a difference of 0.000002 mm at the corners, and the part was 4 % too large. Two rings of points lie on a ball too. So compare in the middle of the triangles and compare the volume as well.
- Programs cut round faces open along a line. Full circles must start there, or PrusaSlicer finds open edges although OpenCascade calls the solid valid. Check with both.
- The trial splits at sharp edges only. Rounded edges that flow into each other need a better split.

### Who does it

| Program | What it does | Licence or price |
| --- | --- | --- |
| [mesh2cad](https://pypi.org/project/mesh2cad/) | STL to STEP, and to CadQuery, OpenSCAD or FreeCAD scripts with named sizes. Planes, cylinders, balls, cones, constant roundings. Falls back to triangles and says so. Simple mechanical parts only | MIT, Python |
| [stl2step](https://dev.to/open-madscience/stl2step-37e3) | Also free areas, as fitted patches, with 0.3 mm allowed by default | Not for commercial use |
| [Fusion](https://help.autodesk.com/cloudhelp/ENU/Fusion-Mesh/files/MESH-CONVERT-TO-SOLID.htm) | Faceted, Prismatic, Organic. Organic has an accuracy setting | Organic needs a paid extension |
| [Geomagic Design X](https://www.goengineer.com/blog/geomagic-design-x-features-and-tutorials) | The professional tool for scans. Splits in regions, shows the difference in colour | Paid |
| [scan2brep](https://github.com/Davinmk1/scan2brep) | Points to STEP. 40 of 40 synthetic parts valid. No real scan tested | MIT, Python, very young |
| [ABRA-CAD](https://arxiv.org/abs/2611.37420), [CADENA](https://arxiv.org/abs/2608.00799) | Research of 2026. They rebuild the steps of CAD and compare with the model. ABRA-CAD overlaps 86 % on average on 748 real parts | Research |

### Rules proposed for us

1. The user starts it, sees the difference in colour, and says yes or no.
2. The slider is the **allowed difference in mm**. The number of pieces follows from it. This is the same idea as the export, where the resolution is set and the number of triangles follows.
3. What isn't recognised stays triangles and is named. Never a silent guess.
4. First step: turned objects and machine parts. That covers vases, pots, lamps and holders.

## Foam inside a model of triangles

![Which cells stay formulas](diagrams/inside.svg)

Yes, the foam stays formulas up to the export. Only cells that meet the surface are cut with the triangles of the model.

Tried with Manifold on the bumpy stone, 70 cells, 117 windows: one closed part, cut in 0.08 seconds. All 1,794 points of the stone outside the openings stayed where they were, within 0.000002 mm. So rule 1 of the [first report](report.md#imported-models) holds.

- Windows close to the surface must be left out, or they break the net on the surface. The trial needs 2 mm.
- The openings on the surface still have sharp corners.
- The result leaves as 3MF or STL. STEP makes sense only when the surface is formulas too.

**STEP import** is the better way in, as the owner says. It needs a CAD library to read and cut, 6.9 MB, loaded only on demand. Not tried.

## Formats that keep parameters

STEP loses them. The standard has parts for [parameters](https://www.govinfo.gov/content/pkg/GOVPUB-C13-38c6804180ddd38aa87a68f74ad21bcc/pdf/GOVPUB-C13-38c6804180ddd38aa87a68f74ad21bcc.pdf) and for history, tried in prototypes. CAD programs write only the finished shape.

| Format | Parameters | For us |
| --- | --- | --- |
| [OpenSCAD](https://en.wikibooks.org/wiki/OpenSCAD_User_Manual/Customizer) | Plain text with names, ranges, steps and groups, such as `height = 80; // [20:1:200]`. Sets of values as JSON | **The ecosystem to join.** MakerWorld's customizer uses the same notation, by an [unofficial description](https://nelsonjchen.github.io/unofficial-makerworld-parametric-model-maker-openscad-docs/pmm-openscad-api/) |
| [CadQuery](https://github.com/CadQuery/cadquery), [build123d](https://github.com/gumyr/build123d) | Python programs, exact faces, Apache 2.0 | Possible as an export |
| FreeCAD, `.FCStd` | Yes, a zip with an XML file, from search results | Only FreeCAD can recompute it |
| [KCL by Zoo](https://zoo.dev/docs/kcl-lang) | Plain text | Young. Watch it |
| 3MF | Not by itself. Programs may add notes of their own, which others must ignore | A place to carry our recipe |

Proposal:

1. The original of each object is a **recipe**: a small text file with names, ranges, units and values.
2. Every export carries the recipe. Opening our own STEP, 3MF or SVG again brings the sliders back.
3. Export `.scad` for objects that OpenSCAD can describe, such as all turned ones.
4. Import `.scad` later. [OpenSCAD for the browser](https://github.com/openscad/openscad-wasm) exists, but is GPL 2 and gives triangles. It has to stay apart from our MIT code.

**Storage:** a design of today has about 6 kB. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) allows 1 GB and about 100 GB of traffic a month, which is more than 100,000 such objects. [Cloudflare R2](https://developers.cloudflare.com/r2/pricing/) has 10 GB and all traffic free. So recipes never need it, only large packed files would.

## Licence of our objects

My reading of the licence texts, not legal advice.

| Licence | People may | They must | Can somebody lock us out? |
| --- | --- | --- | --- |
| **[CC0](https://creativecommons.org/publicdomain/zero/1.0/legalcode)**, recommended | Everything, also sell | Nothing | No. We give up our rights, but nobody gets them. Who changes an object can own only the changes |
| [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode.en) | Everything, also sell | Name us. Add no further limits | No |
| CC BY-SA | Everything, also sell | Name us, and share changes the same way | No, but it stops many sellers |

- CC0 can't be taken back. It doesn't touch names and patents, so the name of the tool stays the owner's. Where a country doesn't allow giving up rights, it works as a free licence for everyone.
- The public history on GitHub shows that an object was there first. That helps if somebody claims it wrongly.
- The code stays MIT. What a user makes belongs to the user, and the page should say so.
- Objects that others give us must be CC0 as well, or keep their own licence next to them. For screws, [BOSL2](https://github.com/BelfrySCAD/BOSL2) is BSD and fine. [BOLTS](https://github.com/berndhahnebach/BOLTS) is GPL 3 and not.

## First views that were corrected

| First view | Result |
| --- | --- |
| Planes, cylinders, cones and balls are recognised reliably | In clean models. Two of them can fit the same corners, and noise soon leaves a hole |
| A slider in mm instead of a polynomial order | Confirmed, tried on the vase |
| The foam's inside stays exact in a model of triangles | Confirmed, tried |
| STEP loses parameters, OpenSCAD is the ecosystem to check | Confirmed |
| CC0, or CC BY for credit | Confirmed by the texts |

## Not tested

A print. The files in Fusion or FreeCAD. Rounded edges in an imported part. Screw threads, which are curves our writer could store. Reading a STEP file. A recipe inside an export.
