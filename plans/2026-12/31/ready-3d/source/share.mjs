// The picture that other sites show with a link to the 3D page: SITE=<checkout> node share.mjs
import { site, root } from './site.mjs'; const { b, t } = await site('/3d/', 1200, 630, { scale: 1 }), w = (n) => new Promise((r) => setTimeout(r, n));
await t.js(`document.querySelector('[data-choose=ready]').click()`); await w(500); await t.js(`document.querySelector('[data-ref=lotus]').click()`); await w(2500); await t.shot(root + '/3d/share.png'); console.log(t.errors); b.close(); process.exit();
