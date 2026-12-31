// The proposed ready designs in 3D. from: a design of the 2D library or null, d: what changes in 2D, o: the height, see 3d/job.js in the editor
// look: where to look from (round, up). ramp: colours from the lowest to the highest cell. up: the piece stands on its lower edge
export const DESIGNS = [
  { id: 'causeway', d: { shape: 'round', w: 170, h: 130, skin: 'basalt', count: 150, gap: 0.6, rim: 0.8, round: 3, frame: '#23282c' }, o: { look: 'skyline', floor: 3, amount: 42, highest: 'hills', seed: 4, mixed: 0.16 }, ramp: ['#2f5d68', '#4a5257', '#6b7276', '#8d9290', '#8fa06a'], look: [-1.15, 0.5] },
  { id: 'sunflower', from: 'P01', d: { gap: 1, frame: '#3a2210' }, o: { look: 'pebbles', floor: 3, amount: 7, rise: 16, mixed: 0, highest: 'inside', seed: 1 }, ramp: ['#f7b21b', '#f0a015', '#c9761a', '#7a4318', '#4a2812'], look: [-1.3, 0.72] },
  { id: 'butterfly', from: 'A01', d: {}, o: { look: 'pebbles', floor: 2.4, amount: 3, bend: 'fold', bent: 46, seed: 1 }, look: [-1.2, 0.62] },
  { id: 'lotus', from: 'I07', d: { frame: '#7a2f56' }, o: { look: 'facets', floor: 3, amount: 15, tilt: 'out', bend: 'bowl', bent: 26, seed: 1 }, ramp: ['#f7d774', '#f3a9b8', '#e77f9f', '#d05f8b'], look: [-1.2, 0.62] },
  { id: 'bowl', from: 'I02', d: { frame: '#1d7f95', gap: 2.6, rim: 4 }, o: { look: 'raised', floor: 0, amount: 4, bend: 'bowl', bent: 55, seed: 1 }, look: [-1.2, 0.6] },
  { id: 'moon', from: 'H05b', d: { frame: '#e9dcb4', tint: '#cdbb8a' }, o: { look: 'hollows', floor: 1.2, amount: 8, seed: 1 }, look: [-1.35, 0.95] },
  { id: 'palette', d: { shape: 'round', w: 220, h: 160, count: 13, even: 8, gap: 9, rim: 12, round: 100, seed: 12, frame: '#f4f1ea', tint: '#ffffff', palette: ['#d9433f', '#f2a81d', '#f3dc6b', '#4f9b5e', '#2f7fb5', '#7a56a5', '#f2efe6'] }, o: { look: 'hollows', floor: 2, amount: 12, wall: 3, seed: 1 }, look: [-1.25, 0.8] },
  { id: 'window', from: 'H08b', d: {}, o: { look: 'raised', floor: 0.8, amount: 7, seed: 1 }, look: [-1.25, 0.42], up: true },
  { id: 'nautilus', from: 'P05', d: { frame: '#5b2c1c' }, o: { look: 'pebbles', floor: 3, amount: 9, rise: 14, highest: 'inside', mixed: 0, seed: 1 }, ramp: ['#f7e3cf', '#edbf97', '#d98e5f', '#b9603a'], look: [-1.3, 0.75] },
  { id: 'tray', d: { shape: 'rect', w: 240, h: 150, skin: 'giraffe', count: 46, gap: 4, rim: 9, round: 30, frame: '#f1dfb8', palette: ['#8d4a1f', '#a65a2a', '#b86c33', '#7b3f1b'] }, o: { look: 'pebbles', floor: 3, amount: 1.6, wall: 16, seed: 1 }, look: [-1.15, 0.72] },
  { id: 'fish', from: 'A09', d: {}, o: { look: 'facets', floor: 3, amount: 4, tilt: 'right', rise: 4, highest: 'inside', mixed: 0, seed: 1 }, ramp: ['#ffd27a', '#f79a52', '#ef7b45', '#d9512f'], look: [-1.35, 0.7] },
  { id: 'turtle', from: 'A03', d: {}, o: { look: 'pebbles', floor: 3, amount: 5, rise: 9, highest: 'inside', mixed: 0, seed: 1 }, ramp: ['#a9c78a', '#64a87f', '#3f8d6c', '#2b6b57'], look: [-1.2, 0.66] },
  { id: 'pens', d: { shape: 'round', w: 96, h: 96, count: 9, even: 6, gap: 2.4, rim: 2.4, round: 40, seed: 5, frame: '#2f7f86', tint: '#1f5a60' }, o: { look: 'raised', floor: 2.4, amount: 62, rise: 45, highest: 'side', seed: 1 }, look: [-1.25, 0.5] },
  { id: 'cat', from: 'A05', d: { gap: 2.4, rim: 3, frame: '#d9864a' }, o: { look: 'raised', floor: 0, amount: 14, seed: 1 }, look: [-1.15, 0.2], up: true },
  { id: 'mask', from: 'H11', d: { frame: '#efe6d2', gap: 2.2, rim: 2.2 }, o: { look: 'raised', floor: 0, amount: 5, bend: 'arch', bent: 34, seed: 1 }, look: [-1.3, 0.3], up: true },
  { id: 'sweep', from: 'H04', d: { frame: '#26323a', gap: 1.6, rim: 3 }, o: { look: 'skyline', floor: 4, amount: 34, highest: 'around', mixed: 0.05, seed: 1 }, ramp: ['#f4d58d', '#f0a868', '#d9728a', '#7d5ba6', '#34436b'], look: [-1.35, 0.8] },
  { id: 'dunes', from: 'I03', d: { frame: '#a4512f' }, o: { look: 'raised', floor: 2, amount: 3, bend: 'wave', bent: 22, seed: 1 }, look: [-1.25, 0.5] },
  { id: 'heart', from: 'H06', d: {}, o: { look: 'pebbles', floor: 2.5, amount: 6, rise: 11, highest: 'inside', mixed: 0, seed: 1 }, ramp: ['#f58a7a', '#ee5b58', '#d93647', '#a81d3a'], look: [-1.3, 0.72] },
  { id: 'sound', d: { shape: 'rect', w: 200, h: 200, skin: 'honey', count: 110, gap: 1, rim: 1, round: 4, frame: '#3b2a1c' }, o: { look: 'skyline', floor: 5, amount: 48, highest: 'chance', seed: 7, mixed: 0 }, ramp: ['#5a3a22', '#8a5a34', '#b98050', '#d9a873', '#edcfa2'], look: [-1.15, 0.7] },
  { id: 'soap', d: { shape: 'round', w: 135, h: 92, skin: 'pebbles', count: 34, gap: 3.2, rim: 4, round: 100, frame: '#5e6a6e', palette: ['#d9d4c7', '#a9aca8', '#c9c4b8', '#b39f8b', '#eeeae0'] }, o: { look: 'pebbles', floor: 3, amount: 6, lift: 4, bend: 'bowl', bent: 9, wall: 0, seed: 1 }, look: [-1.2, 0.62] }
];
