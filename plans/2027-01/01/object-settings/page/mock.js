// The mock-up runs on the real calculation and the real 3D view of the editor, copied next to it by source/stage.mjs
import { makeViewer } from './3d/viewer.js'; import { check, edit, FLAT, solidOf, sizesOf } from './app/design.js'; import { OBJECTS, bodyOf } from './app/objects.js';
const $ = (id) => document.getElementById(id), app = $('app'), over = $('over'), mm = (v) => String(Math.round(v * 10) / 10);
const ALL = { vase: ['Vase', 'netvase'], lamp: ['Lamp shade', 'shade'], ball: ['Foam ball', 'foamball'], flat: ['Flat piece', 'butterfly'] };
const DIMS = (o) => o === 'flat' ? [['w', 'Width', 40, 250], ['h', 'Height', 40, 250]] : OBJECTS[o].dims;
const TRY = { a: 'Press <b>Object</b> in the menu and choose one. The page splits, and its sliders appear at the side. Press Done, then open Object again.', b: 'Press <b>Object</b> in the menu and choose one. Then pull the blue dots or the sliders. Later the button on the picture brings you back.', c: 'Press <b>Object</b> in the menu, or tap the object itself. The menu becomes the menu of this object until you press Done.' };
let d = { ...edit(check({}), { count: 70, gap: 2.4, w: 120, h: 90 }), solid: { ...FLAT, object: 'vase', net: 'open', wall: 2, tone: 'climb', ramp: ['#0f4c5c', '#2a9d8f', '#8fd3c1'] } };
let v = 'a', page = '', before = null;
const S = () => solidOf(d), obj = () => S().object, sizes = () => obj() === 'flat' ? { w: d.w, h: d.h } : sizesOf(S());
const patchSize = (k, x) => obj() === 'flat' ? { [k]: x } : { solid: { ...S(), dims: { ...S().dims, [obj()]: { ...sizes(), [k]: x } } } };
const sizeText = () => { const m = sizes(), o = obj(); if (o === 'flat') return `${mm(m.w)} × ${mm(m.h)} mm`; const [w, h] = bodyOf(o, m); return o === 'ball' ? `${mm(w)} mm` : `${mm(w)} × ${mm(h)} mm`; };

// ---- the shape ----
const worker = new Worker(new URL('./3d/worker.js', import.meta.url), { type: 'module' }), view = makeViewer($('c')); let no = 0, busy = false, again = false;
const shape = () => { if (busy) { again = true; return; } busy = true; worker.postMessage({ no: ++no, job: 'shape', design: d, dark: false }); };
worker.onmessage = ({ data }) => { busy = false; if (data.error) $('info').textContent = data.error; else { const s = view.show(data); $('info').textContent = s.map(mm).join(' × ') + ' mm'; } if (again) { again = false; shape(); } };
worker.onerror = () => { $('info').textContent = 'The calculation could not start'; };
new ResizeObserver(() => view.size()).observe($('c'));
const set = (patch) => { d = edit(d, patch); shape(); };

// ---- parts that all three use ----
const row = (k, t, a, b, x, unit = '', step = 1) => `<div class="r"><label for="i-${k}">${t}</label><input id="i-${k}" type="range" data-k="${k}" min="${a}" max="${b}" step="${step}" value="${x}"><input type="number" aria-label="${t} in ${unit || 'mm'}" data-k="${k}" min="${a}" max="${b}" step="${step}" value="${mm(x)}"></div>`;
const sliders = () => { const m = sizes(); return DIMS(obj()).map(([k, t, a, b, , u, s]) => row(k, t, a, b, m[k], u, s)).join('') + `<button class="b" data-do="first">First sizes</button>`; };
const cards = (cls = '', text = true) => Object.entries(ALL).map(([o, [t, pic]]) => `<button class="o ${cls}" data-o="${o}" aria-pressed="${text !== 'pick' && o === obj()}"><img src="pic/${pic}.webp" alt="">${t}</button>`).join('');
const still = (t, x) => `<div class="line still">${t}<span>${x}</span></div>`;
const menu = () => `<div class="pad">${row('count', 'Cells', 12, 200, d.count)}${row('gap', 'Bar width', 1.2, 6, d.gap, '', 0.1)}</div><button class="line" data-do="object"><b>Object</b><span>${ALL[obj()][0]}, ${sizeText()} ›</span></button>${still('Pattern', 'Free cells')}${still('Surface', 'Open net')}${still('Colours', 'Low to high')}${still('Fine tune', 'Evenness, roundness')}${still('Export', 'STEP, 3MF, STL')}`;
const head = (t, back) => `<div class="top">${back || ''}<b>${t}</b><button class="b" data-do="cancel">Cancel</button><button class="b go" data-do="done">Done</button></div>`;

// ---- where things are ----
const home = (to) => { const c = $('c'), i = $('info'); if (c.parentNode !== to) { to.append(c, i); view.size(); } };
const draw = () => {
  document.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); $('try').innerHTML = TRY[v];
  $('tag').hidden = v !== 'b'; $('tag').textContent = `${ALL[obj()][0]}, ${sizeText()}. Edit`; $('info').hidden = v === 'b' && page === '';
  const own = v === 'c' && page;
  $('side').innerHTML = own ? `<div class="back"><b>Object</b><button class="b" data-do="cancel">Cancel</button><button class="b go" data-do="done">Done</button></div><div class="pad"><div class="four">${cards()}</div><h3>${ALL[obj()][0]}</h3>${sliders()}</div>` : menu();
  if (!page || own) { home($('stage')); over.hidden = true; over.innerHTML = ''; return; }
  home($('stage')); over.hidden = false;
  if (page === 'all') over.innerHTML = `<div class="top"><b>Choose an object</b><button class="b" data-do="cancel">Cancel</button></div><div class="all">${cards('', 'pick')}</div>`;
  else if (v === 'a') { over.innerHTML = `${head('Object')}<div class="split"><div class="strip">${cards()}</div><div class="show"></div><div class="set"><h3>${ALL[obj()][0]}</h3>${sliders()}</div></div>`; home(over.querySelector('.show')); }
  else { over.innerHTML = `${head(ALL[obj()][0], '<button class="b" data-do="all" aria-label="All objects">‹ All</button>')}<div class="two"><div class="show"><svg id="plan" role="img" aria-label="Outline with handles"></svg></div><div class="set">${sliders()}<p class="why">Only the form, without cells. They come when you press Done.</p></div></div>`; fit = 0; plan(); }
};

// ---- B: the outline with handles. Its formula is that of app/objects.js ----
let fit = 0;
const s3 = (x) => x * x * (3 - 2 * x), radius = (kind, t, [a, b, c]) => kind === 1 ? (t < c ? a + (1 - a) * s3(t / c) : 1 + (b - 1) * s3((t - c) / (1 - c))) : a + (b - a) * t + c * 4 * t * (1 - t);
// what can be pulled: where it is as x, y in mm from the middle of the lower edge, and what a place means
const HOLD = {
  vase: (m) => [[Math.max(m.w, m.neck) / 2, m.h * m.at / 100, (x, y) => ({ w: 2 * x, at: y / m.h * 100 }), 'Widest'], [m.neck / 2, m.h, (x, y) => ({ neck: 2 * x, h: y }), 'Neck, height']],
  lamp: (m) => [[m.top / 2, m.h, (x, y) => ({ top: 2 * x, h: y }), 'Top, height'], [(m.top + m.low) / 4 + m.belly, m.h / 2, (x) => ({ belly: x - (m.top + m.low) / 4 }), 'Belly'], [m.low / 2, 0, (x) => ({ low: 2 * x }), 'Bottom']],
  ball: (m) => [[m.w / 2, m.w / 2, (x) => ({ w: 2 * x }), 'Width']],
  flat: (m) => [[m.w / 2, m.h, (x, y) => ({ w: 2 * x, h: y }), 'Width, height']]
};
const plan = () => {
  const svg = $('plan'); if (!svg) return; const W = svg.clientWidth, H = svg.clientHeight, m = sizes(), o = obj(), [w, h, form] = o === 'flat' ? [m.w, m.h] : bodyOf(o, m);
  fit ||= Math.min((W - 190) / w, (H - 90) / h) * 0.85; const X = (x) => W / 2 - 20 + x * fit, Y = (y) => H / 2 + h * fit / 2 - y * fit;
  let side = o === 'flat' ? [[w / 2, 0], [w / 2, h]] : Array.from({ length: 61 }, (_, i) => o === 'ball' ? [w / 2 * Math.sin(Math.PI * i / 60), w / 2 * (1 - Math.cos(Math.PI * i / 60))] : [w / 2 * radius(OBJECTS[o].kind, i / 60, form), h * i / 60]);
  const pts = [...side, ...side.slice().reverse().map(([x, y]) => [-x, y])].map(([x, y]) => `${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join('L'), low = Y(0) + 24, left = X(-w / 2) - 20;
  svg.innerHTML = `<path class="f" d="M${pts}Z"/><path class="m" d="M${X(-w / 2)} ${low}H${X(w / 2)}M${X(-w / 2)} ${low - 6}v12M${X(w / 2)} ${low - 6}v12M${left} ${Y(0)}V${Y(h)}M${left - 6} ${Y(0)}h12M${left - 6} ${Y(h)}h12"/><text x="${X(0)}" y="${low + 20}" text-anchor="middle">${mm(w)} mm</text><text transform="translate(${left - 8} ${(Y(0) + Y(h)) / 2}) rotate(-90)" text-anchor="middle">${mm(h)}</text>` + HOLD[o](m).map(([x, y, , t], i) => `<text x="${X(x) + 16}" y="${Y(y) + 5}">${t}</text><circle class="k" cx="${X(x)}" cy="${Y(y)}" r="10"/><circle class="hit" data-hold="${i}" cx="${X(x)}" cy="${Y(y)}" r="22"/>`).join('');
  svg.back = (e) => { const b = svg.getBoundingClientRect(); return [Math.max(1, (e.clientX - b.left - W / 2 + 20) / fit), e.clientY - b.top]; };
};
over.addEventListener('pointerdown', (e) => {
  const i = e.target.dataset?.hold; if (i === undefined) return; e.preventDefault(); const svg = $('plan'), y0 = svg.back(e)[1], at = HOLD[obj()](sizes())[i][1];
  const move = (q) => { const [x, y] = svg.back(q), change = HOLD[obj()](sizes())[i][2](x, Math.max(1, at + (y0 - y) / fit)); for (const [k, , a, b, , , step = 1] of DIMS(obj())) if (k in change) d = edit(d, patchSize(k, Math.min(b, Math.max(a, Math.round(change[k] / step) * step)))); values(); plan(); };
  const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); fit = 0; plan(); shape(); };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
addEventListener('resize', () => { fit = 0; plan(); });

// ---- input ----
const values = (but) => { const m = { ...sizes(), count: d.count, gap: d.gap }; app.querySelectorAll('[data-k]').forEach((e) => { if (e !== but) e.value = mm(m[e.dataset.k]); }); };
const take = (e, done) => {
  const k = e.target.dataset?.k; if (!k) return; let x = +e.target.value; const a = +e.target.min, b = +e.target.max; if (e.target.type === 'number') { if (!done && (!e.target.value || x < a || x > b)) return; x = Math.min(b, Math.max(a, x || a)); }
  set(k === 'count' || k === 'gap' ? { [k]: x } : patchSize(k, x)); values(done ? null : e.target); plan();
};
app.addEventListener('input', (e) => take(e, false)); app.addEventListener('change', (e) => { take(e, true); if ($('plan')) { fit = 0; plan(); } });
const open = (to) => { if (!page) before = d; page = to; draw(); };
$('tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; if (page && before) { d = before; shape(); } v = b.dataset.v; page = ''; before = null; seen = false; draw(); });
let seen = false; // the first time all objects are shown, later the chosen one
app.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'tag') open('one'); else if (b.dataset.o) { const o = b.dataset.o; if (o !== obj()) set({ solid: { ...S(), object: o } }); seen = true; page = 'one'; draw(); view.look('start'); }
  else if (b.dataset.do === 'object') open(v === 'c' || seen ? 'one' : 'all'); else if (b.dataset.do === 'all') open('all');
  else if (b.dataset.do === 'done') { page = ''; before = null; draw(); } else if (b.dataset.do === 'cancel') { if (before && before !== d) { d = before; shape(); } page = ''; before = null; draw(); }
  else if (b.dataset.do === 'first') { const o = obj(); if (o === 'flat') set({ w: 120, h: 90 }); else { const { [o]: gone, ...dims } = S().dims || {}; set({ solid: { ...S(), dims } }); } draw(); }
});
// C: a tap on the object, not a pull
let down = null; $('c').addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY, Date.now()]; }); $('c').addEventListener('pointerup', (e) => { if (v === 'c' && !page && down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6 && Date.now() - down[2] < 500) open('one'); });
if (['#b', '#c'].includes(location.hash)) v = location.hash[1]; draw(); shape(); window.mock = { get d() { return d; }, get page() { return page; } };
