// Makes a copy of the editor with the three mock-ups in it. Never writes into the editor itself.
// node build.mjs <folder of voronoi> <folder to write>
import { readFileSync as r, writeFileSync as w, mkdirSync, cpSync, readdirSync, rmSync } from 'fs'; import path from 'path';
const [src, out] = process.argv.slice(2), here = import.meta.dirname, rep = (t, a, b) => { if (t.split(a).length !== 2) throw new Error('not once: ' + a); return t.replace(a, () => b); };
rmSync(out, { recursive: true, force: true }); mkdirSync(out + '/app/library', { recursive: true }); mkdirSync(out + '/engine');
for (const f of readdirSync(src + '/engine')) if (f.endsWith('.js')) cpSync(path.join(src, 'engine', f), path.join(out, 'engine', f));
for (const f of ['design.js', 'theme.js', 'tour.js', 'library/list.js', 'library/shapes.js']) cpSync(path.join(src, 'app', f), path.join(out, 'app', f));
const lib = readdirSync(src + '/app/library'), pack = (ext, f) => JSON.stringify(Object.fromEntries(lib.filter((x) => x.endsWith(ext)).map((x) => [x.slice(0, -ext.length), f(r(`${src}/app/library/${x}`, 'utf8'))])));
w(out + '/app/designs.json', pack('.json', JSON.parse)); w(out + '/app/pictures.json', pack('.svg', (t) => t));
cpSync(here + '/library.js', out + '/app/library.js'); cpSync(here + '/mock.js', out + '/app/mock.js');
w(out + '/app/style.css', r(src + '/app/style.css', 'utf8') + r(here + '/mock.css', 'utf8'));
let s = r(src + '/app/sections.js', 'utf8');
s = rep(s, "import { minis } from './library.js';", "import { minis, section, chosen } from './library.js';");
s = rep(s, 'export const SECTIONS = [', "export const SECTIONS = [\n  { id: 'choose', t: 'Choose by picture', r: 'Choose', fill: 0.35, i: 'M4 4H14V13H4ZM18 4H28V13H18ZM4 16H14V25H4ZM18 16H28V25H18Z', sum: chosen, b: section },");
w(out + '/app/sections.js', s);
let m = r(src + '/app/main.js', 'utf8');
m = rep(m, "tab = 'size'", "tab = 'choose'"); m = rep(m, 'thumb(); drawParts(); track();\n};', "thumb(); drawParts(); track(); dispatchEvent(new Event('mocksync'));\n};");
m = rep(m, 'const library = makeLibrary({', `globalThis.mock = { get d() { return d; }, paint, edit, wear, check, fitBars, change, load, open, say, fromLibrary, track, snap: () => ({ d, past: [...past] }), back: (s) => { d = s.d; past = s.past; later(); }, one: (s) => { if (d !== s.d) past = [...s.past, s.d]; sync(); } };\nconst library = makeLibrary({`);
w(out + '/app/main.js', m);
let h = r(src + '/index.html', 'utf8'); const body = h.slice(h.indexOf('<body>') + 6, h.indexOf('<script type="module"'));
w(out + '/index.html', r(here + '/head.html', 'utf8') + body + '<script type="module" src="app/mock.js"></script>\n</body>\n</html>\n');
