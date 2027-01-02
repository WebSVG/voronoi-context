// Takes the pictures of the library in the editor: SITE=<checkout> node cards.mjs <folder> [part] [parts] [only ids like this]. Several parts can run at the same time. Says which styles do not come out as asked
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { site, root } from '../../../../2026-12/31/ready-3d/source/site.mjs';
const [, , out, part = 0, parts = 1, only = ''] = process.argv, like = new RegExp(only); fs.mkdirSync(out, { recursive: true }); const { CARDS } = await import('file:///' + path.join(root, '3d/cards.js').replaceAll('\\', '/')), { b, t } = await site('/3d/', 900, 700, { scale: 2 });
for (const c of CARDS.filter((c, i) => i % parts === +part && like.test(c.id))) {
  const r = await t.js(`window.cardPicture('${c.id}')`); if (!r?.pic) { console.log('NONE', c.id, JSON.stringify(r)?.slice(0, 200)); continue; } const want = { double: 'double', soap: 'foam', lava: 'foam', pith: 'foam', milk: 'foam' }[c.kind]; if (c.made && want && r.became !== want) console.log('NOT', want, c.id, r.became);
  const f = path.join(out, c.id + '.webp'); fs.writeFileSync(f, Buffer.from(r.pic.split(',')[1], 'base64')); execFileSync('magick', [f, '-trim', '+repage', '-resize', '204x204', '-background', 'none', '-gravity', 'center', '-extent', '220x220', '-quality', '70', '-define', 'webp:alpha-quality=15', '-define', 'webp:method=6', f]);
}
console.log('part', part, 'done', t.errors.slice(0, 5)); b.close(); process.exit();
