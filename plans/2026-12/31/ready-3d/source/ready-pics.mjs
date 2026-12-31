// Takes the pictures of the ready designs for the 3D page of the editor, on nothing: SITE=<checkout> node ready-pics.mjs. Writes 3d/ready/*.webp
import fs from 'node:fs'; import { site, root } from './site.mjs';
const { b, t } = await site('/3d/', 900, 700); fs.mkdirSync(root + '/3d/ready', { recursive: true });
const ids = await t.js(`import('/3d/ready.js').then((m) => m.READY.map((x) => x.id))`);
for (const id of ids) { const u = await t.js(`window.readyPicture('${id}')`); fs.writeFileSync(`${root}/3d/ready/${id}.webp`, Buffer.from(u.split(',')[1], 'base64')); }
console.log(ids.length, t.errors); b.close(); process.exit();
