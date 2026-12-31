// Mock-up: a first section with Pattern, Shape and Ready designs. Each opens a full-screen page, in three versions (body[data-v]).
import { GROUPS, LIST } from './library/list.js';
import { SHAPES } from './library/shapes.js';
import { SKINS, skinOf } from '../engine/skins.js';
const M = () => globalThis.mock, V = () => document.body.dataset.v, Q = (q) => document.querySelector(q);
const [designs, pictures] = await Promise.all(['designs', 'pictures'].map((f) => fetch('app/' + f + '.json').then((r) => r.json())));
const urls = {}, pic = (ref) => urls[ref] ||= URL.createObjectURL(new Blob([pictures[ref]], { type: 'image/svg+xml' }));
export const minis = () => '', known = (ref) => LIST.find((x) => x.ref === ref), read = async (ref) => designs[ref], titled = (n) => ['Flower', 'Ring', 'Panel with holes'].includes(n) || LIST.some((x) => x.title === n);
const SIMPLE = { rect: ['Box', 'Four straight sides, in any size.', 'Panels, trays, coasters and doors.'], round: ['Round', 'A circle or an oval.', 'Trivets, clock faces and lids.'], arch: ['Arch', 'A round top on a straight base.', 'Window pictures, mirrors and lanterns.'], leaf: ['Leaf', 'Two curves with two tips.', 'Pendants, earrings and place cards.'] };
const nameOf = (d) => d.shape === 'custom' ? d.custom.name : SIMPLE[d.shape][0], cellsOf = (d) => d.skin ? skinOf(d.skin).t : 'Free cells';
export const chosen = (d) => `${cellsOf(d)}, ${nameOf(d)}`;
const USE = {
  giraffe: 'Trays, phone cases, or an inlay in two kinds of wood.', turtle: 'Coasters and magnets. The small plates make a border by themselves.', crocodile: 'Straps, bookmarks and long panels. Long shapes show the rows best.',
  fish: 'Bathroom panels, mobiles and wall tiles.', dragonfly: 'Thin, clear acrylic for a window. The veins are fine, so cut it with a laser.', mud: 'Table tops and wall panels with a natural look.',
  honey: 'Shelves, trivets and covers for vents, where every opening should be the same.', pebbles: 'Trivets and garden signs. The soft corners suit a milling tool.', basalt: 'Puzzles and mosaics. The thin gaps lose little material.',
  foam: 'Lamp shades, with large and tiny spots of light.', glass: 'Coloured acrylic or transparent paper in a dark frame.', shatter: 'Posters and covers, where the eye should go to one point.', terrazzo: 'Stickers, posters and coasters with loose chips.'
};
const KINDS = {
  pattern: { t: 'Pattern', tease: () => 'New cells and colours on your shape', top: (d) => `Every picture is your shape, ${nameOf(d)}, with other cells and colours. Shape and size stay.` },
  shape: { t: 'Shape', tease: (d) => d.skin ? `Another outline, filled with ${cellsOf(d)}` : 'Another outline, filled with your cells', top: (d) => `Every picture is another shape with your cells: ${cellsOf(d)}. They are placed anew for each shape.` },
  ready: { t: 'Ready designs', tease: () => 'A finished piece, replaces shape and pattern', top: () => 'A ready design replaces everything: shape, size, cells and colours. Undo brings your work back.' }
};
const ITEMS = {
  pattern: SKINS.map((x) => ({ id: x.id, t: x.t, how: x.how, use: USE[x.id] })),
  shape: [...Object.entries(SIMPLE).map(([id, [t, how, use]]) => ({ id, t, how, use, simple: 1 })), ...SHAPES.map((x) => ({ id: x.ref, t: x.title, use: known(x.ref)?.use }))],
  ready: LIST.map((x) => ({ id: x.ref, t: x.title, use: x.use, how: x.story, group: x.group }))
};
const outlines = {}, wrap = (n) => `<svg viewBox="${-n.w / 60} ${-n.h / 60} ${n.w * 31 / 30} ${n.h * 31 / 30}" aria-hidden="true">${M().paint(n, Math.max(n.w, n.h) / 130)}</svg>`;
let take = 'both';
// what choosing an item changes on the design d
const patch = (kind, it, d) => {
  if (kind === 'pattern') return M().wear(d, it.id, take);
  if (it.simple) return { shape: it.id };
  const r = designs[it.id], custom = outlines[it.id] ||= { name: it.t, rings: r.custom.rings }, w = r.w || 200, h = r.h || 120, k = Math.max(d.w, d.h) / Math.max(w, h), W = Math.max(5, w * k), H = Math.max(5, h * k);
  return { shape: 'custom', custom, lock: true, w: W, h: H, ...M().fitBars(custom, W, H) };
};
const same = (kind, it, d) => kind === 'pattern' ? d.skin === it.id : kind === 'shape' ? (it.simple ? d.shape === it.id : d.shape === 'custom' && d.custom.name === it.t) : d.lib === it.id;
const picture = (kind, it, d) => kind === 'ready' ? `<img src="${pic(it.id)}" alt="">` : wrap(M().edit(d, patch(kind, it, d)));
const apply = (kind, it) => {
  const m = M(), d = m.d; if (kind === 'ready') m.load(m.fromLibrary(designs[it.id], it.id, { unit: d.unit })); else m.change(kind + Date.now(), patch(kind, it, d));
};
export const begin = async () => { const m = M(), cat = ITEMS.shape.find((x) => x.t === 'Sitting cat'); m.change('a', patch('shape', cat, m.d)); m.change('a', patch('pattern', ITEMS.pattern[0], m.d)); m.change('a', { look: 'both' }); };

// ---- the section in the panel ----
export const section = `<div id="entries">${Object.keys(KINDS).map((k) => `<button class="entry" data-gal="${k}"><span class="epic" id="epic-${k}"></span><span class="etext"><b>${KINDS[k].t}</b><span id="tease-${k}"></span></span></button>`).join('')}</div>`;
let entryT, luck = LIST[[0, 3, 4, 14, 18, 28][Math.floor(Math.random() * 6)]].ref;
addEventListener('mocksync', () => { clearTimeout(entryT); entryT = setTimeout(() => {
  const d = M().d, html = { pattern: wrap(d), shape: silhouette(d), ready: `<img src="${pic(luck)}" alt="">` };
  for (const k in KINDS) { Q('#epic-' + k).innerHTML = html[k]; Q('#tease-' + k).textContent = KINDS[k].tease(d); }
}, 60); });
const silhouette = (d) => { const s = d.shape === 'custom' ? d.custom.rings.map((r) => 'M' + r.map(([x, y]) => `${x * d.w} ${y * d.h}`).join('L') + 'Z').join('') : { rect: `M0 0H${d.w}V${d.h}H0Z`, round: `M0 ${d.h / 2}a${d.w / 2} ${d.h / 2} 0 1 0 ${d.w} 0a${d.w / 2} ${d.h / 2} 0 1 0 ${-d.w} 0Z`, arch: `M0 ${d.h}V${d.h / 2}a${d.w / 2} ${d.h / 2} 0 0 1 ${d.w} 0V${d.h}Z`, leaf: `M0 ${d.h / 2}Q${d.w / 2} ${-d.h / 2} ${d.w} ${d.h / 2}Q${d.w / 2} ${d.h * 1.5} 0 ${d.h / 2}Z` }[d.shape]; return `<svg viewBox="0 0 ${d.w} ${d.h}" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${s}"/></svg>`; };

// ---- the full-screen page ----
export function makeLibrary() {
  const box = document.createElement('dialog'); box.id = 'page'; box.setAttribute('aria-labelledby', 'page-t'); document.body.append(box);
  let kind, at = 0, run = 0, snap = null; const $ = (q) => box.querySelector(q);
  const text = (it) => `<b>${it.t}</b>${it.use ? `<span class="use">${it.use}</span>` : ''}${it.how ? `<span class="how">${it.how}</span>` : ''}`;
  const seg = (attr, list, on) => `<div class="seg" role="group">${list.map(([k, t]) => `<button data-${attr}="${k}" aria-pressed="${k === on}">${t}</button>`).join('')}</div>`;
  const cards = () => { // groups have a title, others are one grid
    const one = (it, i) => `<button class="card" data-n="${i}" aria-label="${it.t}"><span class="cpic"></span><span class="ctext">${V() === '2' ? `<b>${it.t}</b>` : text(it)}</span></button>`, L = ITEMS[kind];
    return kind === 'ready' ? GROUPS.map((g, j) => `<h3>${g}</h3><div class="cards">${L.map((it, i) => it.group === j ? one(it, i) : '').join('')}</div>`).join('') : `<div class="cards">${L.map(one).join('')}</div>`;
  };
  const render = () => {
    const v = V(), d = M().d, L = ITEMS[kind]; at = Math.max(0, L.findIndex((it) => same(kind, it, d))); box.dataset.v = v; box.dataset.kind = kind;
    const title = v === '3' ? seg('kind', Object.entries(KINDS).map(([k, x]) => [k, x.t]), kind) : `<h2 id="page-t">${KINDS[kind].t}</h2>`;
    const end = v === '3' ? '<button class="b" data-x="cancel">Cancel</button><button class="b go" data-x="done">Done</button>' : '<button class="b" data-x="close">Close</button>';
    const some = kind === 'pattern' ? seg('take', [['both', 'Cells and colours'], ['cells', 'Only cells'], ['colours', 'Only colours']], take) : kind === 'shape' && v !== '3' ? '<button class="b dash" data-x="import">Import your own SVG</button>' : '';
    box.innerHTML = `<div class="ptop">${title}<span class="gap"></span>${end}</div><div class="pmain">${v === '1' ? '' : '<div class="big"><div class="bigpic"></div><div class="bigtext"></div></div>'}<div class="wall"><p class="say">${KINDS[kind].top(d)}</p>${some}${cards()}</div></div>`;
    fill(); if (v !== '1') big();
    const cur = L.some((it) => same(kind, it, d)) && $(`[data-n="${at}"]`); if (cur && at > 3) cur.scrollIntoView({ block: 'center' });
  };
  const fill = () => {
    const me = ++run, d = M().d, L = ITEMS[kind]; L.forEach((it, i) => $(`[data-n="${i}"]`).classList.toggle('now', V() === '2' ? i === at : same(kind, it, d)));
    const step = (i) => { if (me !== run || !box.open || !L[i]) return; $(`[data-n="${i}"] .cpic`).innerHTML = picture(kind, L[i], d); setTimeout(step, 0, i + 1); }; setTimeout(step, 0, 0);
  };
  const big = () => {
    const it = ITEMS[kind][at], d = M().d;
    if (V() === '3') { $('.bigpic').innerHTML = wrap(d); $('.bigtext').innerHTML = `<b>${chosen(d)}</b>`; return; }
    $('.bigpic').innerHTML = picture(kind, it, d); $('.bigtext').innerHTML = `${text(it)}<div class="f"><button class="b" data-x="prev" aria-label="The one before">‹</button><button class="b" data-x="next" aria-label="The next one">›</button><button class="b go grow" data-x="use">${kind === 'ready' ? 'Open this design' : 'Use ' + it.t}</button></div>`;
    ITEMS[kind].forEach((_, i) => $(`[data-n="${i}"]`).classList.toggle('now', i === at));
  };
  const X = {
    close: () => box.close(), cancel: () => { M().back(snap); box.close(); },
    done: () => { M().one(snap); box.close(); if (M().d !== snap.d) M().open('choose', false); M().track(); },
    use: () => { box.close(); apply(kind, ITEMS[kind][at]); }, import: () => { box.close(); Q('[data-do=import]').click(); },
    prev: () => turn(-1), next: () => turn(1)
  };
  const turn = (s) => { const n = ITEMS[kind].length; at = (at + s + n) % n; big(); $(`[data-n="${at}"]`).scrollIntoView({ block: 'nearest' }); };
  box.addEventListener('click', (e) => {
    e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; const x = b.dataset;
    if (x.x) X[x.x](); else if (x.kind) { kind = x.kind; render(); } else if (x.take) { take = x.take; render(); }
    else if (x.n) { const it = ITEMS[kind][+x.n]; if (V() === '1') { box.close(); apply(kind, it); } else if (V() === '2') { at = +x.n; big(); } else { apply(kind, it); fill(); big(); $('.say').textContent = KINDS[kind].top(M().d); } }
  });
  box.addEventListener('cancel', (e) => { if (V() === '3') { e.preventDefault(); X.cancel(); } });
  box.addEventListener('keydown', (e) => { e.stopPropagation(); if (V() === '2' && !e.target.matches('input') && ['ArrowLeft', 'ArrowRight'].includes(e.key)) turn(e.key === 'ArrowLeft' ? -1 : 1); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-gal]'); if (!b) return; kind = b.dataset.gal; snap = M().snap(); box.showModal(); render(); });
  return () => {};
}
