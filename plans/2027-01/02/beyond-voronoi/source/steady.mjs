// How much an object changes when one slider moves a little
import { coral, folded, seashell } from './objects.mjs'; const box = (l) => [0, 1, 2].map((k) => Math.round(Math.max(...l.map((p) => p[k])) - Math.min(...l.map((p) => p[k])))).join(' x ');
for (const angle of [48, 49, 50, 51, 52]) { const c = coral({ seed: 1, light: -0.1, angle, rounds: 6, room: 6.5, reach: 16 }); console.log('coral, angle', angle, 'branches', c.L.length, 'size', box(c.N)); }
for (const grow of [2.0, 2.1, 2.2]) console.log('seashell, growth', grow, 'size', box(seashell({ grow }).pts)); for (const twist of [0.4, 0.5, 0.6]) console.log('folded vase, twist', twist, 'size', box(folded({ twist }).pts));
