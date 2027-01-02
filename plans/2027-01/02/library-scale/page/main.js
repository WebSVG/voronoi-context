// The four mock-ups. What they share comes first: the pictures, and one design in 3D.
import { LIST, OBJECTS, TABS, TINTS, KINDS, OPEN, PIC, SLIDERS, nameOf } from './list.js';
import { FACTS } from './facts.js';
const $ = (id) => document.getElementById(id), view = $('view'), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, lower = (s) => s[0].toLowerCase() + s.slice(1);
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), covers = (tab) => OBJECTS.filter((o) => o.tab === tab);

// ---- small pictures: first the tiny one from the sheet of everything, then the sharp one, when scrolling slows down ----
const SHEETS = Math.ceil(LIST.length / PIC.each), ready = new Set(), asked = new Set(), at = (n, cols, rows) => [`${cols * 100}% ${rows * 100}%`, `${cols > 1 ? n % cols / (cols - 1) * 100 : 0}% ${rows > 1 ? Math.floor(n / cols) / (rows - 1) * 100 : 0}%`];
const css = (file, [size, pos]) => `background-image:url(pic/${file}.webp);background-size:${size};background-position:${pos}`, rowsOf = (n, c) => Math.ceil(n / c);
const sharp = (n) => { const s = Math.floor(n / PIC.each), many = Math.min(PIC.each, LIST.length - s * PIC.each); return css('s' + s, at(n % PIC.each, PIC.cols, rowsOf(many, PIC.cols))); }, tiny = (n) => css('tiny', at(n, PIC.tinyCols, rowsOf(LIST.length, PIC.tinyCols)));
const isCover = (n) => LIST[n].o.cover === n, coverOf = (o) => css('covers', at(o.i, PIC.covers, rowsOf(OBJECTS.length, PIC.covers))), cover = (o) => `<i class="pic" style="${coverOf(o)}"></i>`;
const best = (n) => isCover(n) ? coverOf(LIST[n].o) : ready.has(Math.floor(n / PIC.each)) ? sharp(n) : tiny(n), pic = (n) => `<i class="pic" data-n="${n}" style="${best(n)}"></i>`;
const set = (el, n) => { if (el.dataset.n !== String(n)) { el.dataset.n = n; } el.style.cssText = best(n); };
let soon = 0, busy = 0;
const sharpen = (ms = 110) => { clearTimeout(soon); soon = setTimeout(() => {
  const want = new Set(); for (const e of document.querySelectorAll('.pic[data-n]')) { const s = Math.floor(e.dataset.n / PIC.each); if (ready.has(s) || want.has(s) || isCover(+e.dataset.n)) continue; const r = e.getBoundingClientRect(); if (r.width && r.bottom > -80 && r.top < innerHeight + 80 && r.right > 0 && r.left < innerWidth + 60) want.add(s); }
  for (const s of want) { if (asked.has(s) || busy >= 10) continue; asked.add(s); busy++; const i = new Image(); i.onload = () => { busy--; ready.add(s); for (const e of document.querySelectorAll('.pic[data-n]')) if (Math.floor(e.dataset.n / PIC.each) === s) e.style.cssText = best(+e.dataset.n); sharpen(0); }; i.onerror = () => { busy--; asked.delete(s); }; i.src = `pic/s${s}.webp`; }
  weigh();
}, ms); };
const weigh = () => { let b = 0; for (const e of performance.getEntriesByType('resource')) if (e.name.includes('/pic/')) b += e.encodedBodySize; $('loaded').textContent = b ? `${Math.round(b / 1024)} KB` : ''; }; setInterval(weigh, 1500);
performance.setResourceTimingBufferSize?.(2000);

// ---- shapes: one worker for the large one, two for small pictures. They and three.js load when the first design opens ----
let stage = null, still = null, lookFrom = null, big = null, crew = [], no = 0, run = 0; const todo = [];
const hire = () => { const w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }), open = new Map(); w.onmessage = ({ data }) => { const f = open.get(data.no); open.delete(data.no); f?.(data); }; w.onerror = (e) => { console.error(e.message); for (const f of open.values()) f({ error: 'The calculating part could not be loaded' }); open.clear(); }; return { busy: false, ask: (job) => new Promise((ok) => { open.set(++no, ok); w.postMessage({ no, ...job }); }) }; };
const canvas = document.createElement('canvas'); canvas.setAttribute('aria-label', 'The design in 3D. Drag to turn it');
const tools = async () => { if (stage) return; const { makeViewer } = await import('./3d/viewer.js'); stage ||= makeViewer(canvas); still ||= makeViewer($('still')); still.size(); big ||= hire(); if (!crew.length) crew = [hire(), hire()]; new ResizeObserver(() => { if (canvas.isConnected) stage.size(); }).observe(canvas); };
const angle = (o) => o.fam === 'turned' ? [-0.95, /bowl|dish|planter/i.test(o.t) ? .5 : .3] : o.fam === 'box' ? o.body.stand ? [-.4, .34] : [-.95, .62] : o.fam === 'animal' ? [-.85, .22] : o.fam === 'ball' ? [-.95, .35] : o.body.stand ? [-1.25, .16] : [-1.2, .8];
// small live pictures, one after the other. A new design clears what still waits
const pump = () => { for (const w of crew) { if (w.busy || !todo.length) continue; const { job, el, me } = todo.shift(); w.busy = true; w.ask({ ...job, small: true }).then((d) => { w.busy = false; if (d.m && me === run && el.isConnected) { still.show(d.m); still.look(angle(LIST[job.n].o)); el.style.cssText = `background-image:url(${still.picture()})`; el.classList.add('still'); } pump(); }); } };
const paint = (el, job) => { todo.push({ el, job, me: run }); pump(); };

/** a design that can be changed: shows it in 3D in `host`. state: { n, v, tint } */
const show3d = async (host, state) => {
  const e = LIST[state.n], me = ++run; todo.length = 0; host.classList.remove('live'); host.innerHTML = `${pic(state.n)}<span class="say">Calculating the shape</span>`; sharpen(0); host.append(canvas);
  try { await tools(); } catch (x) { console.error(x); host.querySelector('.say').textContent = 'The 3D part could not be loaded. Check your connection and open the design again.'; return; }
  if (me !== run) return; host.append(canvas); stage.size(); return again(host, state, true);
};
let newest = null, working = false;
const again = async (host, state, first) => {
  newest = { host, state, me: run, first }; if (working) return; working = true;
  while (newest) { const q = newest; newest = null; const d = await big.ask({ n: q.state.n, v: q.state.v, tint: q.state.tint }); if (q.me !== run || !q.host.isConnected) continue;
    if (!d.m) { console.error(d.error); q.host.querySelector('.say').textContent = 'This size does not work. Try another one.'; continue; }
    stage.show(d.m); if (q.first) stage.look(angle(LIST[q.state.n].o)); q.host.classList.add('live'); q.host.querySelector('.say').textContent = 'Drag to turn'; window.lastMs = Math.round(d.ms); }
  working = false;
};
const cellsOf = (e) => { const seen = new Map(); for (const x of LIST.slice(e.o.from, e.o.from + e.o.many)) if (!seen.has(x.kind) || x.tint === e.tint) seen.set(x.kind, x); seen.set(e.kind, e); return [...seen.values()]; };
// the parts with pictures, used by the design page and by the steps
const colours = (state) => TINTS.map((t, i) => `<button data-tint="${i}" aria-pressed="${i === state.tint}"><i class="pic sw" style="background-image:linear-gradient(0deg,${t.ramp})"></i>${t.t}</button>`).join('');
const sliders = (state) => SLIDERS(LIST[state.n]).map(([k, t, a, b, v, u]) => `<div class="sl"><button data-to="${k},${a}" aria-label="${t}: least"><i class="pic"></i></button><div><label for="i-${k}"><span>${t}</span><output id="o-${k}">${state.v[k] ?? v} ${u}</output></label><input type="range" id="i-${k}" data-k="${k}" data-u="${u}" min="${a}" max="${b}" value="${state.v[k] ?? v}"></div><button data-to="${k},${b}" aria-label="${t}: most"><i class="pic"></i></button></div>`).join('');
const live = (root, state) => { // fills the pictures of the sliders, then those of the colours
  for (const b of root.querySelectorAll('[data-to]')) { const [k, v] = b.dataset.to.split(','); paint(b.firstElementChild, { n: state.n, tint: state.tint, v: { ...state.v, [k]: +v } }); }
  for (const b of root.querySelectorAll('[data-tint]')) paint(b.firstElementChild, { n: state.n, tint: +b.dataset.tint, v: state.v });
};
const wire = (root, host, state, cells) => {
  const put = (k, v) => { state.v[k] = v; const i = root.querySelector(`#i-${k}`); i.value = v; root.querySelector(`#o-${k}`).textContent = `${v} ${i.dataset.u}`; again(host(), state); };
  root.oninput = (x) => { const k = x.target.dataset.k; if (k) put(k, +x.target.value); };
  root.onclick = (x) => { const b = x.target.closest('button'); if (!b) return; if (b.dataset.to) { const [k, v] = b.dataset.to.split(','); put(k, +v); } if (b.dataset.tint) { state.tint = +b.dataset.tint; for (const y of root.querySelectorAll('[data-tint]')) y.setAttribute('aria-pressed', y === b); again(host(), state); } if (b.dataset.go) cells(+b.dataset.go); if (b.dataset.edit !== undefined) b.parentElement.querySelector('span').textContent = 'Here the editor would open with this design.'; };
};

// ---- one design ----
const detail = $('detail');
export const open = (n) => {
  const e = LIST[n], state = { n, v: {}, tint: e.tint }, same = LIST.filter((x) => x.kind === e.kind && x.o !== e.o && x.o.fam === e.o.fam), others = [...new Map([...same.filter((x) => x.o.tab === e.o.tab), ...same].map((x) => [x.o.i, x])).values()].slice(0, 14);
  detail.innerHTML = `<div class="stage"></div><button class="x" aria-label="Close">×</button><div class="body"><h2 id="d-name">${nameOf(e)}</h2><p>${e.o.use}</p><h3>Make it fit</h3>${sliders(state)}<h3>Colours</h3><div class="strip">${colours(state)}</div><h3>Other cells on it</h3><div class="strip">${cellsOf(e).map((x) => `<button data-go="${x.n}" aria-pressed="${x === e}">${pic(x.n)}${KINDS[x.kind]}</button>`).join('')}</div><h3>The same cells on others</h3><div class="strip">${others.map((x) => `<button data-go="${x.n}">${pic(x.n)}${x.o.t}</button>`).join('')}</div><div class="next"><button class="main" data-edit>Open in the editor</button><span role="status"></span></div></div>`;
  if (!detail.open) { detail.showModal(); history.pushState({ detail: 1 }, '', location.href); } const body = detail.querySelector('.body'), host = detail.querySelector('.stage');
  for (const s of detail.querySelectorAll('.strip')) s.onscroll = () => sharpen(); detail.querySelector('.x').onclick = () => history.back(); wire(body, () => host, state, open); body.onscroll = () => sharpen();
  show3d(host, state).then(() => { if (host.isConnected) live(body, state); });
};
detail.addEventListener('cancel', (x) => { x.preventDefault(); history.back(); });
addEventListener('popstate', () => { if (detail.open) { detail.close(); detail.innerHTML = ''; run++; todo.length = 0; if (stop.back) stop.back(); } });
const stop = { back: null };
view.addEventListener('click', (x) => { const b = x.target.closest('[data-open]'); if (b) open(+b.dataset.open); });

// ---- only what is in view is on the page: count items, place(i) gives x, y, w, h ----
const windowed = (box, { count, range, place, fill, height, width }) => {
  const inner = document.createElement('div'); inner.style.cssText = `height:${height}px;${width ? `width:${width}px;` : ''}position:relative`; box.append(inner); const spare = [], used = new Map();
  const draw = () => { const want = new Set(range(box.scrollTop, box.scrollLeft)); for (const [i, el] of used) if (!want.has(i)) { used.delete(i); spare.push(el); } for (const i of want) { if (i < 0 || i >= count || used.has(i)) continue; let el = spare.pop(); if (!el) { el = document.createElement('button'); inner.append(el); } const [x, y, w, h] = place(i); el.style.cssText = `transform:translate(${x}px,${y}px);width:${w}px;height:${h}px`; fill(el, i); used.set(i, el); } for (const el of spare) el.style.cssText = 'display:none'; sharpen(); };
  box.onscroll = draw; draw(); return { inner, draw };
};

// ---- A: shelves ----
const shelves = () => {
  view.innerHTML = `<nav class="tabs" aria-label="Kinds of objects"><div class="strip">${TABS.map(([id, t]) => `<button data-tab="${id}">${cover(covers(id)[0])}${t}<small>${covers(id).reduce((s, o) => s + o.many, 0)}</small></button>`).join('')}</div></nav><div class="scroll">${TABS.map(([id, t]) => `<h2 class="part" data-part="${id}">${t}</h2>${covers(id).map((o) => `<div class="shelf" data-o="${o.i}"><h3>${o.t}<span>${o.use}</span></h3><div class="strip"></div></div>`).join('')}`).join('')}</div>`;
  const box = view.querySelector('.scroll'), tabs = view.querySelector('.tabs .strip'), parts = [...view.querySelectorAll('.part')]; let now = '';
  const see = new IntersectionObserver((l) => { for (const x of l) { const s = x.target.lastElementChild; if (x.isIntersecting && !s.firstChild) { const o = OBJECTS[x.target.dataset.o]; s.innerHTML = Array.from({ length: o.many }, (_, i) => `<button data-open="${o.from + i}" aria-label="${nameOf(LIST[o.from + i])}">${pic(o.from + i)}</button>`).join(''); s.onscroll = () => sharpen(); } else if (!x.isIntersecting && !s.scrollLeft) s.textContent = ''; } sharpen(); }, { root: box, rootMargin: '300px 0px' }); for (const s of view.querySelectorAll('.shelf')) see.observe(s);
  const mark = () => { const top = box.scrollTop + 80, id = (parts.findLast((p) => p.offsetTop <= top) || parts[0]).dataset.part; if (id !== now) { now = id; for (const b of tabs.children) { b.setAttribute('aria-current', b.dataset.tab === id); if (b.dataset.tab === id) tabs.scrollTo({ left: b.offsetLeft - tabs.clientWidth / 2 + b.offsetWidth / 2, behavior: calm() ? 'auto' : 'smooth' }); } } };
  box.onscroll = () => { mark(); sharpen(); }; mark(); tabs.onclick = (x) => { const b = x.target.closest('button'); if (b) box.scrollTo({ top: parts.find((p) => p.dataset.part === b.dataset.tab).offsetTop }); }; return () => see.disconnect();
};

// ---- B: the wall ----
const pick = { tab: '', kind: '', tint: '', light: '', words: '', size: 1, times: 1 };
const wall = () => {
  let tray = ''; const first = (f) => (LIST.find((e) => fits(e) && f(e)) || LIST.find(f)).n, fits = (e, but) => (but === 'tab' || !pick.tab || e.o.tab === pick.tab) && (but === 'kind' || !pick.kind || e.kind === pick.kind) && (but === 'tint' || !pick.tint || TINTS[e.tint].id === pick.tint) && (but === 'light' || !pick.light || OPEN.includes(e.kind) === (pick.light === 'open')) && (!pick.words || pick.words.split(/\s+/).every((w) => `${nameOf(e)} ${e.o.use} ${TABS.find((t) => t[0] === e.o.tab)[1]} ${TINTS[e.tint].t}`.toLowerCase().includes(w)));
  const A = { tab: ['Object', TABS.map(([id, t]) => [id, t]), (id) => (e) => e.o.tab === id], kind: ['Cells', Object.entries(KINDS), (id) => (e) => e.kind === id], tint: ['Colour', TINTS.map((t) => [t.id, t.t]), (id) => (e) => TINTS[e.tint].id === id], light: ['Light', [['open', 'Shines through'], ['closed', 'Closed']], (id) => (e) => OPEN.includes(e.kind) === (id === 'open')] };
  view.innerHTML = `<div class="ask" role="group" aria-label="Filters"></div><div class="tabs" hidden></div><div class="info"></div><div class="scroll wall"></div><div id="grip" role="presentation"></div><div id="bubble" hidden></div>`;
  const ask = view.querySelector('.ask'), box = view.querySelector('.wall'), bar = view.querySelector('.tabs'), info = view.querySelector('.info'), grip = $('grip'), bubble = $('bubble'); let list = [], grid = null, cols = 3, cell = 100, pulled = false;
  const head = () => {
    ask.innerHTML = Object.entries(A).map(([k, [t, l, f]]) => `<button data-ask="${k}" aria-expanded="${tray === k}" class="${pick[k] ? 'on' : ''}">${k === 'tint' && !pick.tint ? '<i class="pic dots"></i>' : pic(pick[k] ? first(f(pick[k])) : k === 'tab' ? OBJECTS[2].cover : k === 'kind' ? LIST.findIndex((e) => e.kind === 'honey') : LIST.findIndex((e) => e.kind === 'double'))}<span>${pick[k] ? l.find((x) => x[0] === pick[k])[1] : t}</span></button>`).join('');
    bar.hidden = !tray; if (tray) { const [, l, f] = A[tray], left = bar.querySelector('.strip')?.scrollLeft || 0, same = bar.dataset.k === tray; bar.dataset.k = tray; bar.innerHTML = `<div class="strip">${l.map(([id, t]) => { const g = f(id), many = LIST.filter((e) => fits(e, tray) && g(e)).length; return many || pick[tray] === id ? `<button data-pick="${id}" aria-pressed="${pick[tray] === id}">${pic((LIST.find((e) => fits(e, tray) && g(e)) || LIST.find(g)).n)}${t}<small>${many * pick.times}</small></button>` : ''; }).join('')}</div>${tray === 'tab' ? `<div style="padding:8px 12px 0"><input type="search" id="words" placeholder="Or type a word, such as owl" aria-label="Search by word" value="${pick.words.replace(/["&<]/g, '')}"></div>` : ''}`; const s = bar.querySelector('.strip'); if (same) s.scrollLeft = left; s.onscroll = () => sharpen(); }
  };
  const fill = () => {
    list = LIST.filter((e) => fits(e)).map((e) => e.n); const mixed = !pick.tab && !pick.words; if (mixed) { const seen = new Map(); for (const n of list) { const { o } = LIST[n]; if (!seen.has(o) || n === o.cover) seen.set(o, n); } const first = new Set(seen.values()); list = [...first, ...list.filter((n) => !first.has(n))]; } const one = list; if (pick.times > 1) list = Array.from({ length: one.length * pick.times }, (_, i) => one[i % one.length]);
    const any = pick.tab || pick.kind || pick.tint || pick.light || pick.words; info.innerHTML = `<span role="status"><b>${list.length}</b> designs${mixed ? ', one of each first' : ''}</span>${any ? '<button data-clear>Show all</button>' : `<button data-times="1" aria-pressed="${pick.times === 1}">1000</button><button data-times="5" aria-pressed="${pick.times === 5}">5000</button>`}<button data-size="1" aria-label="Smaller pictures">−</button><button data-size="-1" aria-label="Larger pictures">+</button>`;
    lay(0);
  };
  const lay = (keep) => { const W = box.clientWidth - 16, gap = 4; cols = Math.max(2, Math.round(W / [150, 118, 84, 52][pick.size])); cell = (W + gap) / cols; box.textContent = ''; if (!list.length) { box.innerHTML = '<p class="empty">Nothing has all of this. Take one filter away.</p>'; grip.hidden = true; return; }
    const rows = Math.ceil(list.length / cols); grid = windowed(box, { count: list.length, height: rows * cell + 12, place: (i) => [8 + i % cols * cell, 8 + Math.floor(i / cols) * cell, cell - gap, cell - gap], range: (y) => { const a = Math.max(0, Math.floor(y / cell) - 3), b = Math.ceil((y + box.clientHeight) / cell) + 3; return Array.from({ length: (b - a) * cols }, (_, i) => a * cols + i); }, fill: (el, i) => { const n = list[i]; el.dataset.open = n; el.setAttribute('aria-label', nameOf(LIST[n])); if (!el.firstChild) el.innerHTML = '<i class="pic"></i>'; set(el.firstChild, n); } });
    const draw = box.onscroll; box.onscroll = () => { draw(); track(); }; box.scrollTop = Math.floor(keep / cols) * cell; track(); };
  const room = () => box.scrollHeight - box.clientHeight, track = () => { grip.hidden = room() < box.clientHeight; if (!pulled) grip.style.top = box.offsetTop + (box.clientHeight - 64) * (box.scrollTop / (room() || 1)) + 'px'; };
  grip.onpointerdown = (e) => { pulled = true; grip.setPointerCapture(e.pointerId); }; grip.onpointermove = (e) => { if (!pulled) return; const r = view.getBoundingClientRect(), t = Math.min(1, Math.max(0, (e.clientY - r.top - box.offsetTop - 32) / (box.clientHeight - 64))); box.scrollTop = t * room(); grip.style.top = box.offsetTop + t * (box.clientHeight - 64) + 'px'; const o = LIST[list[Math.min(list.length - 1, Math.floor((box.scrollTop + cell) / cell) * cols)]].o; bubble.hidden = false; bubble.innerHTML = cover(o) + o.t; bubble.style.top = Math.min(box.offsetTop + box.clientHeight - 190, Math.max(box.offsetTop, e.clientY - r.top - 95)) + 'px'; }; grip.onpointerup = grip.onpointercancel = () => { pulled = false; bubble.hidden = true; track(); };
  const resize = (k) => { const keep = Math.floor(box.scrollTop / cell) * cols; pick.size = Math.min(3, Math.max(0, pick.size + k)); lay(keep); };
  // two fingers change the size of the pictures
  let wide = 0; box.addEventListener('touchstart', (e) => { if (e.touches.length === 2) wide = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); }, { passive: true }); box.addEventListener('touchmove', (e) => { if (e.touches.length !== 2 || !wide) return; e.preventDefault(); const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (d / wide > 1.35) { wide = d; resize(-1); } else if (d / wide < .74) { wide = d; resize(1); } }, { passive: false });
  const click = (x) => { const b = x.target.closest('button'); if (!b) return; const d = b.dataset; if (d.ask) { tray = tray === d.ask ? '' : d.ask; head(); lay(Math.floor(box.scrollTop / cell) * cols); } if (d.pick) { pick[tray] = pick[tray] === d.pick ? '' : d.pick; head(); fill(); } if ('clear' in d) { Object.assign(pick, { tab: '', kind: '', tint: '', light: '', words: '' }); head(); fill(); } if (d.times) { pick.times = +d.times; head(); fill(); } if (d.size) resize(+d.size); };
  view.addEventListener('click', click); const type = (x) => { if (x.target.id === 'words') { pick.words = x.target.value.toLowerCase().trim(); fill(); } }; view.addEventListener('input', type); const size = () => lay(Math.floor(box.scrollTop / cell) * cols); addEventListener('resize', size);
  head(); fill(); return () => { view.removeEventListener('click', click); view.removeEventListener('input', type); removeEventListener('resize', size); };
};

// ---- C: steps ----
const way = { at: 0, tab: '', o: null, state: null };
const steps = () => {
  const draw = () => {
    const { at: k, tab, o, state } = way, e = state && LIST[state.n], head = (t, p) => `<h2>${t}</h2><p>${p}</p>`, done = [tab && cover(covers(tab)[0]), o && cover(o), way.cells && pic(state.n), way.coloured && `<i class="pic sw" style="background-image:linear-gradient(0deg,${TINTS[state.tint].ramp})"></i>`, null];
    const trail = `<nav class="trail" aria-label="Steps">${['For what', 'Object', 'Cells', 'Colour', 'Size'].map((t, i) => `<button data-step="${i}" class="${done[i] ? 'done' : ''}" ${i === k ? 'aria-current="step"' : ''} ${i <= (o ? 4 : tab ? 1 : 0) ? '' : 'disabled'}>${done[i] || '<i class="pic"></i>'}${t}</button>`).join('')}</nav>`;
    const page = k === 0 ? head('What is it for?', `${LIST.length} designs. Each step leaves fewer.`) + `<div class="grid big">${TABS.map(([id, t]) => `<button data-tab="${id}" aria-pressed="${id === tab}">${cover(covers(id)[Math.min(2, covers(id).length - 1)])}${t}<small>${covers(id).reduce((s, o) => s + o.many, 0)} designs</small></button>`).join('')}</div>`
      : k === 1 ? head('Which one?', `${covers(tab).length} objects. All can be made larger or smaller later.`) + `<div class="grid big">${covers(tab).map((x) => `<button data-o="${x.i}" aria-pressed="${x === o}">${cover(x)}${x.t}<small>${x.use}</small></button>`).join('')}</div>`
      : k === 2 ? head('Which cells?', `${e.o.t} with each kind of cells.`) + `<div class="grid">${cellsOf(e).map((x) => `<button data-cells="${x.n}" aria-pressed="${!!way.cells && x.n === state.n}">${pic(x.n)}${KINDS[x.kind]}</button>`).join('')}</div>`
      : k === 3 ? head('Which colour?', 'The pictures show your object, and are calculated while you look.') + `<div class="grid">${colours(state)}</div><div class="next"><button class="main" data-step="4">Next: size</button></div>`
      : head('Make it fit', 'Tap a picture for the least or the most, or slide between them.') + sliders(state) + '<div class="next" style="flex-wrap:wrap;gap:10px;align-items:center"><button class="main" data-edit>Open in the editor</button><span role="status"></span></div>';
    view.innerHTML = `${trail}${k > 1 ? '<div class="stage"></div>' : ''}<div class="scroll"><div class="step">${page}</div></div>`; const box = view.querySelector('.scroll'), host = view.querySelector('.stage'); box.onscroll = () => sharpen(); sharpen(0);
    const go = (i) => { way.at = i; draw(); }; view.querySelector('.trail').onclick = (x) => { const b = x.target.closest('button'); if (b && !b.disabled) go(+b.dataset.step); };
    if (host) { wire(box, () => host, state, () => {}); const old = box.onclick; box.onclick = (x) => { const b = x.target.closest('button'); if (!b) return; if (b.dataset.cells) { way.cells = true; way.state = { n: +b.dataset.cells, v: state.v, tint: way.coloured ? state.tint : LIST[+b.dataset.cells].tint }; if (LIST[+b.dataset.cells].k !== e.k) way.state.v = {}; return go(3); } if (b.dataset.step) { way.coloured = true; return go(+b.dataset.step); } if (b.dataset.tint) way.coloured = true; old(x); }; show3d(host, state).then(() => { if (host.isConnected) live(box, state); }); }
    else box.onclick = (x) => { const b = x.target.closest('button'); if (!b) return; if (b.dataset.tab) { if (way.tab !== b.dataset.tab) Object.assign(way, { tab: b.dataset.tab, o: null, state: null, cells: false, coloured: false }); go(1); } if (b.dataset.o) { const x = OBJECTS[b.dataset.o]; if (x !== way.o) Object.assign(way, { o: x, state: { n: x.cover, v: {}, tint: LIST[x.cover].tint }, cells: false, coloured: false }); go(2); } };
  };
  draw(); stop.back = null; return () => { run++; todo.length = 0; };
};

// ---- D: the map. One row for each object, one column for each look ----
const place = { tab: 'lamps', near: false, r: 1, c: 3 };
const map = () => {
  view.innerHTML = `<nav class="tabs" aria-label="Kinds of objects"><div class="strip">${TABS.map(([id, t]) => `<button data-tab="${id}">${cover(covers(id)[0])}${t}</button>`).join('')}</div></nav><div class="scroll map" style="overscroll-behavior:none"></div><div class="hint"><span></span><button></button></div>`;
  const box = view.querySelector('.map'), strip = view.querySelector('.tabs .strip'), hint = view.querySelector('.hint'); let rows = [], grid, px = 1, pad = [0, 0], timer = 0, moving = false;
  const lay = () => {
    rows = covers(place.tab); const { near } = place, W = box.clientWidth, H = box.clientHeight, many = Math.max(...rows.map((o) => o.many)); px = near ? Math.min(W * .74, H * .72, 420) : Math.max(64, Math.min(96, W / 5)); pad = near ? [(W - px) / 2, (H - px) / 2] : [8, 8]; box.textContent = ''; box.classList.toggle('near', near); strip.parentElement.hidden = near;
    grid = windowed(box, { count: rows.length * 100, height: rows.length * px + 2 * pad[1] + (near ? 0 : 60), width: many * px + 2 * pad[0], place: (i) => [pad[0] + i % 100 * px + 2, pad[1] + Math.floor(i / 100) * px + 2, px - 4, px - 4],
      range: (y, x) => { const o = []; for (let r = Math.max(0, Math.floor((y - pad[1]) / px) - 1); r <= (y + H - pad[1]) / px + 1 && r < rows.length; r++) for (let c = Math.max(0, Math.floor((x - pad[0]) / px) - 1); c <= (x + W - pad[0]) / px + 1 && c < rows[r].many; c++) o.push(r * 100 + c); return o; },
      fill: (el, i) => { const o = rows[Math.floor(i / 100)], n = o.from + i % 100; el.dataset.at = i; el.setAttribute('aria-label', nameOf(LIST[n])); if (!el.firstChild) el.innerHTML = '<i class="pic"></i><span></span>'; set(el.firstChild, n); el.lastChild.innerHTML = `${o.t}<small>${KINDS[LIST[n].kind]}</small>`; } });
    const draw = box.onscroll; box.onscroll = () => { draw(); if (near && !moving) { clearTimeout(timer); timer = setTimeout(settle, 130); } }; hint.firstChild.textContent = near ? '↔ cells  ↕ objects' : 'Drag anywhere, tap one'; hint.lastChild.textContent = near ? 'See all' : 'Large';
    for (const b of strip.children) b.setAttribute('aria-current', b.dataset.tab === place.tab); jump(); draw();
  };
  const spot = () => place.near ? [Math.round(box.scrollTop / px), Math.round(box.scrollLeft / px)] : [Math.floor((box.scrollTop + box.clientHeight / 2 - 8) / px), Math.floor((box.scrollLeft + box.clientWidth / 2 - 8) / px)], keep = () => { const [r, c] = spot(); place.r = Math.max(0, Math.min(rows.length - 1, r)); place.c = Math.max(0, Math.min(rows[place.r].many - 1, c)); };
  const jump = (smooth) => { place.r = Math.min(place.r, rows.length - 1); place.c = Math.min(place.c, rows[place.r].many - 1); box.scrollTo(place.near ? { top: place.r * px, left: place.c * px, behavior: smooth && !calm() ? 'smooth' : 'auto' } : { top: place.r * px - box.clientHeight / 2 + px / 2, left: place.c * px - box.clientWidth / 2 + px / 2 }); };
  let down = false; const settle = () => { if (!place.near || down || !box.isConnected) return; keep(); if (Math.abs(box.scrollTop - place.r * px) > 1.5 || Math.abs(box.scrollLeft - place.c * px) > 1.5) { moving = true; jump(true); setTimeout(() => { moving = false; }, 380); } };
  box.ontouchstart = () => { down = true; }; box.ontouchend = box.ontouchcancel = () => { down = false; clearTimeout(timer); timer = setTimeout(settle, 130); };
  box.onclick = (x) => { const b = x.target.closest('button'); if (!b) return; const i = +b.dataset.at, r = Math.floor(i / 100), c = i % 100; if (!place.near) { Object.assign(place, { near: true, r, c }); lay(); } else if (r === place.r && c === place.c) open(rows[r].from + c); else { place.r = r; place.c = c; moving = true; jump(true); setTimeout(() => { moving = false; }, 380); } };
  hint.lastChild.onclick = () => { keep(); place.near = !place.near; lay(); }; strip.onclick = (x) => { const b = x.target.closest('button'); if (b) { Object.assign(place, { tab: b.dataset.tab, r: 0, c: 0 }); lay(); } };
  const size = () => lay(); addEventListener('resize', size); lay(); return () => { removeEventListener('resize', size); clearTimeout(timer); };
};

// ---- the first page, and the way between all ----
const V = [['shelves', 'A', 'Shelves', 'Picture tabs on top, one row for each object. Swipe a row to see its cells and colours.', shelves], ['wall', 'B', 'Wall', 'Everything at once. Filters are pictures, and the grip at the right flies through the list.', wall], ['steps', 'C', 'Steps', 'Five questions, answered by tapping pictures. Your design grows at the top.', steps], ['map', 'D', 'Map', 'Objects downwards, cells sideways. Wander in any direction, like on a street map.', map]];
$('home').hidden = V.some((x) => '#' + x[0] === location.hash); // before the pictures below, so that they wait
$('count').textContent = `${LIST.length} designs of ${OBJECTS.length} objects`;
$('parade').innerHTML = Array.from({ length: 36 }, (_, i) => cover(OBJECTS[i * 31 % OBJECTS.length])).join('');
$('cards').innerHTML = V.map(([id, l, t, p]) => `<a href="#${id}"><img loading="lazy" src="shots/${id}.webp" alt="" width="390" height="410"><div><b>${l}. ${t}</b><span>${p}</span><em>Try it</em></div></a>`).join('');
$('switch').innerHTML = V.map(([id, l, t]) => `<a href="#${id}" aria-label="${t}">${l}</a>`).join('');
const bars = (id, l, unit) => { const most = Math.max(...l.map((x) => x[1])); $(id).innerHTML = l.map(([t, v, say]) => `<div><span>${t}</span><p><i style="width:${v / most * 58}%"></i>${say || v + unit}</p></div>`).join(''); };
if (FACTS) { bars('seen', FACTS.seen, ' designs'); bars('taps', FACTS.taps, ' taps'); bars('loads', FACTS.loads, ' KB'); $('code').textContent = FACTS.code; $('time').textContent = FACTS.time; $('grow').innerHTML = FACTS.grow.map(([b, t]) => `<div><b>${b}</b><span>${t}</span></div>`).join(''); }
let leave = null, shown = null;
const route = () => { const v = V.find((x) => '#' + x[0] === location.hash); if (shown === (v?.[0] || '') ) return; shown = v?.[0] || ''; leave?.(); leave = null; if (detail.open) { detail.close(); detail.innerHTML = ''; } $('home').hidden = !!v; $('app').hidden = !v; document.body.classList.toggle('app', !!v); view.textContent = ''; if (!v) return; $('name').textContent = v[2]; for (const a of $('switch').children) { if (a.getAttribute('href') === '#' + v[0]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); } leave = v[4](); sharpen(0); };
addEventListener('hashchange', route); route(); window.mock = { cover: isCover, open, pick, way, place, ready };
