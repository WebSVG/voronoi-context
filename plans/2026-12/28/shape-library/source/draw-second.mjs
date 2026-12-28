// node --no-warnings draw-second.mjs [names]: works out the second versions, some seconds each, and keeps them in ../second/ for build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import N from './second.mjs';
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(N), dir = new URL('../second/', import.meta.url);
mkdirSync(dir, { recursive: true });
for (const k of names) writeFileSync(new URL(k + '.json', dir), JSON.stringify(N[k]()));
