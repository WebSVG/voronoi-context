# Exact round corners and a tool diameter

Opened 27 December 2026, for [issue 27](https://github.com/WebSVG/voronoi/issues/27) and two corners the owner saw stay sharp. [Implementation and checks](implementation.md)

Outcome: corners are geometrically exact, and a milling tool of a given diameter fits into every corner of every cell. The owner asked for proper calculations and nothing approximate.

## Decisions

| Decision | State |
| --- | --- |
| Cells are straight lines and true arcs, in SVG and DXF | Closed |
| Cells too small for the tool are left out and counted | Closed |
| The tool diameter locks the lower part of Roundness, because that part had no effect | Closed, asked for by the owner |

## Exit checks

- [x] Tests prove the tool fits, see [corners.md](../../../../specification/corners.md#what-the-tests-prove).
- [x] The owner was asked to open a DXF with a 6 mm tool in Fusion 360 and answered "all good".
- [x] The owner tested the locked Roundness on the live site.
