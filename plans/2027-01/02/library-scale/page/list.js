// The library as data. An entry is an object with a look. Nothing here is drawn, so the same list serves the page, the worker and the script that takes the pictures.
export const TABS = [
  ['lamps', 'Lamps and candles'], ['vases', 'Vases'], ['pots', 'Pots and bowls'], ['desk', 'Desk and boxes'], ['animals', 'Animals'], ['wall', 'Wall and window'], ['table', 'Table and trays'], ['small', 'To wear and hold']
];
// colours from low to high, with the name people would look for
export const TINTS = [
  ['lagoon', 'Blue green', ['#1f5f78', '#2a7f8e', '#4fa9b0', '#a5dcd2']], ['sunset', 'Orange', ['#d9622f', '#ee9555', '#f4c27a', '#fbe7bd']], ['rose', 'Pink', ['#8e2f6b', '#cf5f83', '#ee9a86', '#f9d9bd']],
  ['forest', 'Green', ['#1f5c43', '#3f8d5f', '#76b074', '#c4d89a']], ['honey', 'Yellow', ['#b5761c', '#dba032', '#f0c55a', '#faE7a8']], ['clay', 'Brown', ['#6d351f', '#a8552f', '#cf8453', '#ecbd92']],
  ['stone', 'White', ['#b9b2a4', '#d5cfc2', '#e9e5db', '#faf8f2']], ['night', 'Blue', ['#1d2f6b', '#3556a8', '#6b8fd6', '#bcd0f2']], ['plum', 'Purple', ['#43266e', '#7146a3', '#a67bcb', '#dcc3ea']], ['coal', 'Grey', ['#23292e', '#434d54', '#6f7b83', '#a9b3b9']]
].map(([id, t, ramp]) => ({ id, t, ramp: ramp.map((c) => c.toLowerCase()) }));

// what the cells look like. light: light and air pass through. kind: the word for the filter
const K = { net: 'Net', fine: 'Fine net', grow: 'Small to large', honey: 'Honeycomb', veins: 'Wing veins', double: 'Double net', foam: 'Foam', pebbles: 'Pebbles', giraffe: 'Giraffe', scales: 'Scales', turtle: 'Turtle', hollows: 'Hollows', facets: 'Facets', blocks: 'Blocks', plain: 'No cells' };
export const KINDS = K, OPEN = ['net', 'fine', 'grow', 'honey', 'veins', 'double', 'foam'];
const LOOKS = {
  turned: [
    ['net', { count: 110, gap: 2.6 }, { net: 'open' }], ['fine', { count: 260, gap: 1.6 }, { net: 'open' }], ['grow', { count: 170, gap: 2 }, { net: 'open', small: 'low' }], ['honey', { skin: 'honey', count: 130, gap: 2.2, round: 40 }, { net: 'open' }],
    ['veins', { skin: 'dragonfly', count: 170, gap: 1.8 }, { net: 'open' }], ['double', { count: 70, gap: 2.6 }, { net: 'open', twin: 7 }], ['foam', { count: 80, gap: 2 }, { net: 'open', twin: 18 }], ['pebbles', { count: 130, gap: 1.6 }, { net: 'pebbles', puff: 3.4 }],
    ['giraffe', { skin: 'giraffe', count: 70, gap: 2.4, round: 20 }, { net: 'pebbles', puff: 1.6 }], ['scales', { skin: 'fish', count: 170, gap: 1.2 }, { net: 'raised', puff: 2.2 }], ['turtle', { skin: 'turtle', count: 80, gap: 2 }, { net: 'pebbles', puff: 2.6 }], ['hollows', { count: 90, gap: 2 }, { net: 'hollows', puff: 2, wall: 3 }]
  ],
  flat: [['net', {}, { look: 'raised', floor: 0 }], ['pebbles', {}, { look: 'pebbles', floor: 2 }], ['facets', {}, { look: 'facets', floor: 2 }], ['blocks', {}, { look: 'skyline', floor: 2, high: 'chance', mixed: 1 }], ['hollows', {}, { look: 'hollows', floor: 2 }], ['honey', { skin: 'honey' }, { look: 'raised', floor: 0 }]],
  box: [['net', { dense: 1.5, gap: 2.4 }], ['honey', { dense: 1.6, gap: 2.2, skin: 'honey' }], ['fine', { dense: 3, gap: 1.6 }], ['grow', { dense: 2, gap: 2, density: 'top' }], ['pebbles', { dense: 1.6, gap: 1.4 }], ['scales', { dense: 2, gap: 1.2, skin: 'fish' }]],
  animal: [['net', { cell: 11, bar: 2 }], ['fine', { cell: 8.4, bar: 1.5 }], ['grow', { cell: 14, bar: 2.8 }], ['plain', { net: false }]],
  ball: [['foam', { count: 60, gap: 2.4 }], ['fine', { count: 130, gap: 1.7 }], ['net', { count: 26, gap: 3.2 }]]
};
const v = (h, w, at, neck) => ({ object: 'vase', dims: { h, w, at, neck } }), l = (h, top, low, belly) => ({ object: 'lamp', dims: { h, top, low, belly } });
const lib = (ref) => ({ ref }), own = (shape, w, h, more) => ({ shape, w, h, ...more });
// tab, family, name, what it is made of, a use
const O = [
  ['lamps', 'turned', 'Table shade', l(130, 84, 120, 6), 'Around a cool LED lamp.'], ['lamps', 'turned', 'Cone shade', l(110, 50, 165, 0), 'Hangs low above a table.'], ['lamps', 'turned', 'Globe lamp', l(128, 44, 44, 48), 'A soft ball of light.'], ['lamps', 'turned', 'Dome shade', l(95, 60, 180, 26), 'For a kitchen or a desk.'],
  ['lamps', 'turned', 'Tower lamp', l(220, 78, 78, 2), 'Stands in a corner.'], ['lamps', 'turned', 'Hourglass lamp', l(190, 120, 120, -20), 'Narrow in the middle.'], ['lamps', 'turned', 'Lantern', l(150, 66, 84, 16), 'For a window or a balcony.'], ['lamps', 'turned', 'Tea light', l(85, 74, 74, 4), 'With a glass inside.'], ['lamps', 'turned', 'LED candle cover', l(120, 92, 96, -6), 'Goes over an LED candle.'],
  ['vases', 'turned', 'Belly vase', v(124, 110, 38, 44), 'Dry flowers.'], ['vases', 'turned', 'Bud vase', v(150, 72, 28, 20), 'For one flower.'], ['vases', 'turned', 'Tall vase', v(230, 92, 62, 58), 'Long stems or pampas grass.'], ['vases', 'turned', 'Tulip vase', v(160, 100, 72, 78), 'Opens like a flower.'], ['vases', 'turned', 'Amphora', v(200, 110, 66, 36), 'High shoulders, narrow neck.'], ['vases', 'turned', 'Gourd vase', v(130, 130, 32, 26), 'Low and round.'], ['vases', 'turned', 'Urn', v(150, 132, 58, 70), 'Wide, for the floor or a shelf.'],
  ['pots', 'turned', 'Plant pot', v(105, 120, 75, 112), 'Around an inner pot.'], ['pots', 'turned', 'Wide planter', v(80, 170, 75, 120), 'For succulents.'], ['pots', 'turned', 'Herb pot', v(120, 92, 75, 90), 'For the kitchen window.'], ['pots', 'turned', 'Fruit bowl', l(70, 190, 80, 10), 'For fruit or bread.'], ['pots', 'turned', 'Small bowl', l(50, 120, 56, 8), 'Keys, nuts or jewellery.'], ['pots', 'turned', 'Jar', v(115, 104, 45, 76), 'For the desk or the bathroom.'],
  ['desk', 'turned', 'Pen cup', v(100, 82, 50, 80), 'Pens and scissors.'], ['desk', 'turned', 'Brush cup', v(130, 74, 50, 70), 'Brushes in the bathroom.'],
  ['small', 'turned', 'Foot roller', l(150, 54, 54, -4), 'Rolls under a tired foot.'], ['small', 'turned', 'Bracelet', l(50, 70, 70, 1), 'Slips over the hand.'], ['small', 'turned', 'Napkin ring', l(50, 42, 42, -3), 'For a festive table.'],

  ['desk', 'box', 'AA battery crate', { crate: [6, 4, 14.5, 50.5] }, '24 AA batteries, like a small drinks crate.'], ['desk', 'box', 'AAA battery crate', { crate: [5, 4, 10.5, 44.5] }, '20 AAA batteries.'], ['desk', 'box', 'Small battery crate', { crate: [4, 2, 14.5, 50.5] }, '8 AA batteries.'], ['desk', 'box', '18650 crate', { crate: [4, 3, 18, 65] }, '12 large round cells.'],
  ['desk', 'box', 'Pen steps', { u: 32, rooms: [[0, 0, 3, 1, 50], [0, 1, 3, 1, 75], [0, 2, 3, 1, 105]], pens: 1 }, 'Three rows, low in front.'], ['desk', 'box', 'Pen holder', { u: 42, rooms: [[0, 0, 1, 1, 60], [1, 0, 1, 1, 60], [0, 1, 1, 1, 95], [1, 1, 1, 1, 95]], pens: 1 }, 'Four rooms in two heights.'],
  ['desk', 'box', 'Cosmetics organizer', { u: 26, rooms: [[0, 0, 4, 2, 24], [0, 2, 1, 1, 45], [1, 2, 1, 1, 45], [2, 2, 1, 1, 45], [3, 2, 1, 1, 45], [0, 3, 2, 2, 85], [2, 3, 2, 2, 85]] }, 'Lipsticks, brushes, bottles and a tray.'], ['desk', 'box', 'Lipstick stand', { u: 24, rooms: [0, 1, 2, 3].flatMap((x) => [0, 1, 2].map((y) => [x, y, 1, 1, 30 + y * 14])) }, '12 lipsticks in steps.'],
  ['desk', 'box', 'Cable box', { u: 40, rooms: [[0, 0, 2, 2, 45], [2, 0, 1, 1, 45], [2, 1, 1, 1, 45], [0, 2, 3, 1, 45]] }, 'Cables, plugs and sticks.'], ['desk', 'box', 'Parts tray', { u: 34, rooms: [0, 1, 2, 3].flatMap((x) => [0, 1, 2].map((y) => [x, y, 1, 1, 28])) }, 'Screws and small parts.'],
  ['desk', 'box', 'Phone stand', { stand: [84, 92, 105, 18, 72, 150, 8] }, 'For your own phone, with or without a case.'], ['desk', 'box', 'Tablet stand', { stand: [170, 130, 140, 22, 250, 175, 8] }, 'For recipes or films.'], ['desk', 'box', 'Book stand', { stand: [190, 130, 170, 26, 150, 210, 18] }, 'Keeps a book open to look at.'], ['desk', 'box', 'Card stand', { stand: [70, 50, 48, 10, 85, 55, 6] }, 'Business cards or a small photo.'],

  ...[['duck', 'Duck', 'honey'], ['turtle', 'Turtle', 'forest'], ['elephant', 'Elephant', 'night'], ['giraffe', 'Giraffe', 'sunset'], ['cat', 'Cat', 'coal'], ['bear', 'Bear', 'clay'], ['fox', 'Fox', 'sunset'], ['rabbit', 'Rabbit', 'stone'], ['owl', 'Owl', 'plum'], ['penguin', 'Penguin', 'night'], ['whale', 'Whale', 'lagoon'], ['fish', 'Fish', 'rose']].map(([animal, t, tint]) => ['animals', 'animal', t, { animal, tint }, 'A first sketch for the collection.']),

  ...[['A01', 'Butterfly'], ['A02', 'Dragonfly'], ['A03', 'Sea turtle'], ['A04', 'Flat owl'], ['A05', 'Sitting cat'], ['A06', 'Stag'], ['A08', 'Long whale'], ['A09', 'Scale fish'], ['P03', 'Ginkgo leaf'], ['P06', 'Tree'], ['H05', 'Moon'], ['H06', 'Heart'], ['H08', 'Church window'], ['H11', 'Skull'], ['H12', 'Guitar'], ['H04', 'Wall clock'], ['I06', 'Eye']].map(([ref, t]) => ['wall', 'flat', t, { ...lib(ref), stand: true }, 'On a wall or in a window.']),
  ['wall', 'flat', 'Arch window', own('arch', 120, 180, { stand: true }), 'Light from behind.'], ['wall', 'flat', 'Wave panel', own('rect', 220, 150, { stand: true, form: 'wave', bent: 20 }), 'Swings like a curtain.'], ['wall', 'flat', 'Round panel', own('round', 180, 180, { stand: true, form: 'dome', bent: 24 }), 'A calm, round shape.'],
  ['table', 'flat', 'Round coaster', own('round', 100, 100), 'Under a cup.'], ['table', 'flat', 'Square coaster', own('rect', 100, 100), 'Under a glass.'], ['table', 'flat', 'Serving tray', own('rect', 230, 150, { edge: 12 }), 'With a raised rim.'], ['table', 'flat', 'Leaf dish', own('leaf', 210, 120, { form: 'bowl', bent: 30 }), 'Keys or sweets.'], ['table', 'flat', 'Round dish', own('round', 200, 200, { form: 'bowl', bent: 40 }), 'Fruit or bread.'], ['table', 'flat', 'Soap dish', own('rect', 120, 80, { form: 'bowl', bent: 9 }), 'Water runs off.'], ['table', 'flat', 'Heart dish', { ...lib('H06'), form: 'bowl', bent: 22 }, 'For rings.'], ['table', 'flat', 'Sunflower trivet', lib('P01'), 'Under a hot pot.'], ['table', 'flat', 'Mandala trivet', lib('I07'), 'Under a teapot.'], ['table', 'flat', 'Nautilus coaster', lib('P05'), 'A spiral under the cup.'], ['table', 'flat', 'Vortex dish', { ...lib('I02'), form: 'bowl', bent: 36 }, 'The eye falls into the middle.'], ['table', 'flat', 'Fish trivet', lib('A09'), 'Under a pan.'],
  ['small', 'flat', 'Drop earrings', lib('H13'), 'Light, in any colour.'], ['small', 'flat', 'Leaf pendant', own('leaf', 70, 34, { form: 'dome', bent: 6 }), 'On a chain.'], ['small', 'flat', 'Hand fan', lib('H03'), 'For summer.'], ['small', 'flat', 'Christmas bauble', lib('H07'), 'Hangs flat on the tree.'],
  ['small', 'ball', 'Foam ball', { w: 70 }, 'To hold, or beside a lamp.'], ['small', 'ball', 'Large foam ball', { w: 120 }, 'For a shelf.']
];
export const OBJECTS = O.map(([tab, fam, t, body, use], i) => ({ i, tab, fam, t, body, use, id: t.toLowerCase().replace(/[^a-z0-9]+/g, '-') }));
// every object comes with every look of its family. Turned objects and balls come in two colours each
const TWICE = { turned: 2, ball: 2 };
export const LIST = [];
for (const o of OBJECTS) {
  o.from = LIST.length; const looks = LOOKS[o.fam];
  looks.forEach(([kind], k) => { for (let c = 0; c < (TWICE[o.fam] || 1); c++) {
    const own = o.fam === 'animal' && (k === 0 || k === 3) ? TINTS.findIndex((x) => x.id === o.body.tint) : -1;
    LIST.push({ n: LIST.length, o, kind, k, tint: own >= 0 ? own : (o.i * 3 + k * 7 + c * 5 + Math.floor(o.i / 3)) % TINTS.length });
  } });
  o.many = LIST.length - o.from; o.cover = o.from + (o.fam === 'turned' ? [0, 7, 4, 14, 2, 10, 6, 18][o.i % 8] : o.fam === 'flat' ? o.i % 5 : o.fam === 'box' ? o.i % 4 : 0);
}
// the pictures: files with `each` entries, one sheet with the cover of every object, and one sheet with all entries, tiny
export const PIC = { size: 168, cols: 4, each: 12, covers: 9, big: 144, tiny: 28, tinyCols: 36 };
export const lookOf = (e) => LOOKS[e.o.fam][e.k];
export const nameOf = (e) => `${e.o.t}, ${K[e.kind].toLowerCase()}`;

/** the few sliders of an object: [key, name, from, to, first value, unit] */
export const SLIDERS = (e) => {
  const o = e.o, [, c] = lookOf(e), pc = (k, t, a, b) => [k, t, a, b, 100, '%'];
  if (o.fam === 'turned') { const [hi, wide] = [o.body.dims.h, o.body.dims.w || Math.max(o.body.dims.low, o.body.dims.top)]; return [['h', 'Height', Math.max(50, Math.round(hi * .6)), Math.min(240, Math.round(hi * 1.5)), hi, 'mm'], ['w', 'Width', Math.round(wide * .7), Math.round(wide * 1.3), wide, 'mm'], ['count', 'Cells', Math.round(c.count * .4), Math.round(c.count * 1.8), c.count, '']]; }
  if (o.fam === 'flat') return [pc('size', 'Size', 50, 200), pc('cells', 'Cells', 40, 200), pc('deep', 'Height of the cells', 40, 220)];
  if (o.fam === 'box') return o.body.crate ? [['nx', 'Batteries across', 2, 8, o.body.crate[0], ''], ['ny', 'Batteries deep', 2, 6, o.body.crate[1], ''], pc('cells', 'Cells', 50, 180)] : [pc('h', 'Height', 60, 150), pc('w', o.body.stand ? 'Width' : 'Size of the rooms', 70, 150), pc('cells', 'Cells', 50, 180)];
  if (o.fam === 'animal') return [pc('head', 'Head', 80, 130), pc('round', 'Roundness', 80, 120), ...(e.kind === 'plain' ? [] : [pc('cells', 'Size of the cells', 75, 140)])];
  return [['w', 'Width', 50, 150, o.body.w, 'mm'], ['count', 'Cells', 20, 200, c.count, '']];
};
