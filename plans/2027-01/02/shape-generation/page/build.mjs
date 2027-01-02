// Puts the page together: node build.mjs [folder]. Default .cache/shape-generation
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
import { span } from '../source/openings.mjs';
const here = dirname(fileURLToPath(import.meta.url)), to = process.argv[2] ?? join(here, '../../../../../.cache/shape-generation'), data = (f) => JSON.parse(readFileSync(join(here, '../data', f), 'utf8'));
mkdirSync(to, { recursive: true });
const wall = data('wall.json').filter((w) => w.name === 'seed1'), at = (kind, cm3) => { const l = data('wall.json').filter((w) => w.kind === kind && w.name !== 'seed2').sort((a, b) => a.cm3 - b.cm3); const j = l.findIndex((w) => w.cm3 >= cm3), a = l[j - 1], b = l[j], t = (cm3 - a.cm3) / (b.cm3 - a.cm3); return Object.fromEntries(['depth', 'light', 'side', 'top'].map((k) => [k, a[k] + (b[k] - a[k]) * t])); };
const same = [['Closed', 'Solid'], ['One net', 'Net'], ['Two nets', 'Double'], ['Foam', 'Foam']].map(([n, k]) => { const o = at(k, 48.9); return { n: `${n}, ${o.depth.toFixed(k === 'Solid' ? 1 : 0)} mm`, ...o }; });
console.log(same);
const path = (rows) => rows.map((l, j) => { let s = ''; for (let i = 0; i < l.length; i += 2) s += `M${l[i] / 2} ${60 - (j + 0.5) / 2}H${l[i + 1] / 2}`; return s; }).join('');
const b = [1, 2, 3].map((i) => data(`bridge-${i}.json`)), main = data('bridge.json'), mid = (n) => { const l = b.map((d) => d.results.find((r) => r.name === n).stiff).sort(); return l[1]; };
const bridge = [{ name: 'Shaped by the load', stiff: main.results.find((r) => /load only/.test(r.name)).stiff, path: path(main.pics['Shaped by the load only']) }, { name: 'Thinner closed plate', stiff: 0.4 }, { name: 'Same seeds, joined', stiff: mid('The same seeds, joined'), path: path(b[0].pics['The same seeds, joined']) }, { name: 'Voronoi, follows the load', stiff: mid('Voronoi that follows the load'), path: path(b[0].pics['Voronoi that follows the load']), hot: 1 }, { name: 'Voronoi, even', stiff: mid('Voronoi, even'), path: path(b[0].pics['Voronoi, even']), hot: 1 }];
const openings = data('openings.json').map(({ name, over10, pic }) => ({ name, over10, pic: ['Even', 'Even, 300 cells', 'Steep honeycomb', 'Steep honeycomb, a little shaken'].includes(name) ? pic.filter((p) => Math.min(...p.map((q) => q[0])) < 125).map((p) => [`M${p.map(([x, y]) => `${+x.toFixed(1)} ${+(100 - y).toFixed(1)}`).join('L')}z`, span(p) > 10 ? 1 : 0]) : undefined }));
const fine = existsSync(join(here, '../data/wall-fine.json')) ? readFileSync(join(here, '../data/fine.txt'), 'utf8').trim() : '';
const D = { cuts: data('cuts.json'), wall, inside: data('inside.json'), same, openings, objects: data('objects.json'), bridge, lamp: data('lamp.json'), fine };
writeFileSync(join(to, 'index.html'), readFileSync(join(here, 'index.html'), 'utf8').replace('/*DATA*/null', () => JSON.stringify(D)));
cpSync(join(here, '../data/layers.json'), join(to, 'layers.json')); cpSync(join(here, 'pic'), join(to, 'pic'), { recursive: true });
