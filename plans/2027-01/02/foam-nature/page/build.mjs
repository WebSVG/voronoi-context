// Puts the page together: node build.mjs. Result in .cache/foam-nature
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
import { front, fill, settle } from '../source/settle.mjs';
const here = dirname(fileURLToPath(import.meta.url)), to = join(here, '../../../../../.cache/foam-nature'); mkdirSync(to, { recursive: true });
const net = front(2), short = (l) => l.map((p) => p.map((x) => +x.toFixed(3)));
const walls = [1.45, 1.6, 2, 2.5].map((d) => { const a = fill(net, d, 2); return { d, today: short(a), settled: short(settle(a, net.length, d, 25)) }; });
const D = { net: net.length, walls, vases: JSON.parse(readFileSync(join(here, '../data/vase.json'), 'utf8')), ...JSON.parse(readFileSync(join(here, '../data/gap.json'), 'utf8')) }; delete D.film;
writeFileSync(join(to, 'index.html'), readFileSync(join(here, 'index.html'), 'utf8').replace('/*DATA*/null', () => JSON.stringify(D)));
cpSync(join(here, '../source/cells.mjs'), join(to, 'cells.js')); cpSync(join(here, 'pic'), join(to, 'pic'), { recursive: true });
