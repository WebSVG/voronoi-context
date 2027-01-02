// Works with the editor up to 0268a06. Since then `cards.mjs` in ../../library-scale/source takes the pictures.
// Takes a thumbnail of every recipe of the editor, on nothing: SITE=<checkout> node thumbs.mjs <folder> [part of an id]. Writes <folder>/<group>-<name>.webp
import fs from 'node:fs'; import path from 'node:path'; import { site, root } from '../../../../2026-12/31/ready-3d/source/site.mjs';
const [, , out, part = ''] = process.argv; fs.mkdirSync(out, { recursive: true }); const { RECIPES } = await import('file:///' + path.join(root, 'app/recipes.js').replaceAll('\\', '/')), { b, t } = await site('/3d/', 900, 700); let sum = 0;
for (const { id } of RECIPES.filter((r) => r.id.includes(part))) { const u = await t.js(`window.recipePicture('${id}')`), f = Buffer.from(u.split(',')[1], 'base64'); sum += f.length; fs.writeFileSync(path.join(out, id.replace('/', '-') + '.webp'), f); }
console.log(fs.readdirSync(out).length, 'thumbnails,', Math.round(sum / 1024), 'kB', t.errors); b.close(); process.exit();
