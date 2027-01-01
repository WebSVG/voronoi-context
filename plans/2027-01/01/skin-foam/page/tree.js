// The actions of the 3D page as a tree. The mock counts itself against it (source/check.mjs), and source/tree.mjs writes the diagram and the numbers.
// An action is anything to touch: a button, a picture to choose, a slider, a field. view: where it appears. opens: the view it leads to.
import { OBJECTS, PATTERNS, READY, PAL } from './design.js';
const n = (x) => Object.keys(x).length;
export const ZONES = { bar: 'Top bar', pic: 'On the picture', panel: 'Panel' };
/** the views that open. 'part': a section of the panel, only one at a time, the list stays. 'page' covers everything. 'over': on top of the picture or the page */
export const VIEWS = { ready: ['Ready designs', 'page'], object: ['Object', 'part'], gallery: ['All objects', 'page'], pattern: ['Pattern', 'part'], surface: ['Surface', 'part'], colours: ['Colours', 'part'], fine: ['Fine tune', 'part'], extras: ['Extras', 'part'], export: ['Export', 'part'], save: ['Export, full page', 'page'], more: ['Settings', 'over'], look: ['Look from', 'over'], cut: ['Cut', 'over'] };
/** [zone, view or '', name, how many, what it opens, only with this extra] */
export const TREE = [
  ['bar', '', 'User guide', 1], ['bar', '', 'To 2D', 1], ['bar', '', 'Undo, redo', 2], ['bar', '', 'Settings', 1, 'more'], ['bar', 'more', 'Light or dark', 1], ['bar', 'more', 'Controls beside or below', 2],
  ['pic', '', 'Turn or move', 2], ['pic', '', 'Zoom', 2], ['pic', '', 'Reset the view', 1], ['pic', '', 'Look from', 1, 'look'], ['pic', '', 'Cut', 1, 'cut'], ['pic', 'look', 'Front, side, top', 3], ['pic', 'cut', 'X, Y, Z', 3], ['pic', 'cut', 'Place of the cut', 1],
  ['panel', '', 'Ready designs', 1, 'ready'], ['panel', '', 'Object', 1, 'object'], ['panel', '', 'Pattern', 1, 'pattern'], ['panel', '', 'Surface', 1, 'surface'], ['panel', '', 'Colours', 1, 'colours'], ['panel', '', 'Cells', 1], ['panel', '', 'Bar width', 1], ['panel', '', 'Fine tune', 1, 'fine'], ['panel', '', 'Extras', 1, 'extras'], ['panel', '', 'Export', 1, 'export'],
  ['panel', '', 'Depth', 1, '', 'depth'], ['panel', '', 'Inside', 2, '', 'depth'], ['panel', '', 'Exact numbers', 2, '', 'numbers'],
  ['panel', 'ready', 'Ready designs', n(READY)], ['panel', 'object', 'Another object', 1, 'gallery'], ['panel', 'object', 'Sliders of the object', (d) => OBJECTS[d.object].dims.length], ['panel', 'object', 'Wall', 1], ['panel', 'gallery', 'Objects', n(OBJECTS)],
  ['panel', 'pattern', 'Patterns', n(PATTERNS)], ['panel', 'pattern', 'New cells', 1], ['panel', 'surface', 'Surfaces', 4], ['panel', 'colours', 'Palettes', n(PAL)], ['panel', 'colours', 'Order', 3],
  ['panel', 'fine', 'Evenness', 1], ['panel', 'fine', 'Roundness', 1], ['panel', 'fine', 'Cell sizes', 3], ['panel', 'extras', 'Switches', 2], ['panel', 'export', 'Formats', 4, 'save'], ['panel', 'save', 'Tabs', 4], ['panel', 'save', 'Close up or whole', 2], ['panel', 'save', 'Largest error', (d) => d.fmt === 'step' || d.fmt === 'own' ? 0 : 1], ['panel', 'save', 'Save', 1]
];
const num = (x, d) => typeof x === 'function' ? x(d) : x, on = (a, extras) => !a[5] || extras[a[5]];
/** is this action in reach, with these views open? One more for the way back */
export const inReach = (a, open, extras) => { if (!on(a, extras)) return false; const page = open.find((v) => VIEWS[v][1] === 'page'); if (page) return a[1] === page; if (a[1]) return open.includes(a[1]); return true; };
export const count = (d, open, extras) => { const back = open.some((v) => VIEWS[v][1] === 'page') ? 1 : 0, zone = { bar: 0, pic: 0, panel: back }; for (const a of TREE) if (inReach(a, open, extras)) zone[a[0]] += num(a[3], d); return { ...zone, now: zone.bar + zone.pic + zone.panel }; };
/** every view there is, with what leads to it */
export const states = () => [[], ...Object.keys(VIEWS).map((v) => [v])];
export const measure = (d, extras = {}) => { const all = TREE.filter((a) => on(a, extras)).reduce((s, a) => s + num(a[3], d), 0), per = states().map((o) => [o[0] || 'start', count(d, o, extras)]); return { all, start: per[0][1], most: Math.max(...per.map((p) => p[1].now)), per }; };
/** the 3D page of the editor as it is, counted in Chrome: [section, all] */
export const TODAY = { all: 89, now: 76, sections: [['Top bar', 10], ['On the picture', 7], ['Side icons', 6], ['Choose', 3], ['Relief', 30], ['Form', 10], ['Cells', 5], ['Colours', 15], ['View', 2], ['Save', 1]] };
/** usual tasks: [what, the views on the way] */
export const TASKS = [['More cells', []], ['Wider bars', []], ['Pebbles in place of a net', ['surface']], ['Honeycomb', ['pattern']], ['A higher vase', ['object']], ['A bowl in place of the vase', ['object', 'gallery']], ['Rounder corners', ['fine']], ['Look inside', ['cut']], ['A file for CAD', ['export', 'save']]];
/** Attention, a first model: what you have to take in on the way to an action. Everything new counts 1. What you have seen and what stayed in its place counts KNOWN. A change of place costs extra, because you have to find your bearings again. The three weights are guesses, to be changed after watching people */
export const WEIGHT = { known: 0.25, part: 0, swap: 4, page: 8 };
/** kind 'one': a section opens in the list. 'swap': the part takes the place of the list, as in the mock before. Both count the way back to the object */
export const attention = (d, path, kind = 'one', extras = {}) => {
  const all = count(d, [], extras), W = WEIGHT; let sum = all.now, there = all.now, away = 0;
  for (const v of path) { const c = count(d, [v], extras), how = VIEWS[v][1]; if (how === 'page') { sum += c.now + W.page; away = W.page; continue; } const fresh = c.now - all.now; if (how === 'over' || kind === 'one') { sum += fresh + there * W.known; there += fresh; } else { sum += fresh + 1 + (all.bar + all.pic + 1) * W.known + W.swap; away = W.swap; } }
  return Math.round(sum + (away ? away + there * W.known : 0));
};
export { num };
