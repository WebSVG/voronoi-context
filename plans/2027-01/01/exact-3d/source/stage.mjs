// Puts the page together in .cache/exact-3d: the diagrams go into the page, so they follow its light and dark colours
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.resolve(here, '../../../../../.cache/exact-3d'); fs.mkdirSync(out, { recursive: true }); fs.cpSync(here + '/../page', out, { recursive: true });
const svg = (n) => fs.readFileSync(`${here}/../diagrams/${n}.svg`, 'utf8').replace(/<rect class="paper"[^>]*>/, '').replace(' color="#14222C"', '').replaceAll('id="arrow"', `id="arrow-${n}"`).replaceAll('url(#arrow)', `url(#arrow-${n})`).replaceAll('#1B7F8C', 'var(--go)').replaceAll('#D9572B', 'var(--hot)').trim();
for (const n of ['index', 'next']) fs.writeFileSync(`${out}/${n}.html`, fs.readFileSync(`${here}/../page/${n}.html`, 'utf8').replace(/<!--svg:(\w[\w-]*)-->/g, (_, n) => svg(n))); console.log(out);
