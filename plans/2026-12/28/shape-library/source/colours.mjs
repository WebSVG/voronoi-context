// Colours of their own for a few designs. palette: up to 8 colours. parts: the number of a colour for each ring of the outline.
// areas: [colour, centre x, centre y, half width, half height] for an ellipse, or [colour, x, y, x, y, x, y, ...] for a polygon,
// as fractions of width and height. A cell belongs to the last area that holds the middle of its largest piece, all others get the first colour.
const box = (c, x0, y0, x1, y1) => [c, x0, y0, x1, y0, x1, y1, x0, y1];
const dragonfly = { palette: ['#a5e0de', '#5cb5c6', '#2c69ad', '#e8a93a'], areas: [box(1, 0, 0.25, 1, 1), box(2, 0.472, 0.13, 0.528, 1), [3, 0.5, 0.11, 0.05, 0.06]] };
const owl = { palette: ['#b06a32', '#f1d49b', '#fbe9bf', '#ec9a2e'], areas: [[1, 0.5, 0.62, 0.27, 0.27], [2, 0.31, 0.237, 0.15, 0.085], [2, 0.69, 0.237, 0.15, 0.085], box(3, 0, 0.93, 1, 1)] };
export default {
  A01: { palette: ['#f08a3c', '#ffc83d'], parts: [0, 0, 1, 1, 0, 0, 0] },
  A02: dragonfly, A02b: dragonfly,
  A03: { palette: ['#5fb08a', '#a8702f', '#e0ac52'], areas: [[1, 0.5, 0.56, 0.23, 0.37], [2, 0.5, 0.55, 0.15, 0.27]] },
  A04: owl, A04b: owl,
  A06: { palette: ['#b9713f', '#ecd9b0', '#7d4a30'], areas: [box(1, 0, 0, 1, 0.53), box(2, 0, 0.88, 1, 1)] },
  A09: { palette: ['#ef7b45', '#ffc24a', '#fff1dc'], areas: [box(2, 0.2, 0, 0.3, 1), box(1, 0.25, 0, 0.66, 0.2), box(1, 0.38, 0.8, 0.7, 1), box(1, 0.76, 0, 1, 1)] },
  P01: { palette: ['#f7bd34', '#c8742a', '#7a4522'], areas: [[1, 0.5, 0.5, 0.348, 0.348], [2, 0.5, 0.5, 0.24, 0.24]] },
  P06: { palette: ['#6aa84a', '#9acb62', '#a06a3c'], areas: [[1, 0.5, 0.36, 0.33, 0.25], [2, 0.42, 0.67, 0.58, 0.67, 1, 1, 0, 1]] },
  I06: { palette: ['#eef3f3', '#5fb4dd', '#1f6ea8'], areas: [[1, 0.5, 0.5, 0.225, 0.459], [2, 0.5, 0.5, 0.135, 0.275]] }
};
