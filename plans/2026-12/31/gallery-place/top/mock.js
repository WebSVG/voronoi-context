// The bar above the mock-ups: which idea is shown, and which one the owner prefers.
const $ = (i) => document.getElementById(i), keep = (k, v) => { try { if (v === undefined) return localStorage.getItem('choose:' + k); localStorage.setItem('choose:' + k, v); } catch { return null; } };
const SAY = { 1: 'Three rows. A wall of cards, one tap takes it.', 2: 'Three tiles. See it large and read, then take it.', 3: 'Folds away after use. Mix shape and pattern in one visit.' };
let v = keep('v') || '1', picked = keep('picked') || '', db = null;
// start in the middle of work, so that it shows how the pictures adapt
try { globalThis.mockStart = !localStorage.getItem('voronoi:design'); } catch { globalThis.mockStart = true; }
const show = () => {
  document.body.dataset.v = v; $('mocksay').textContent = SAY[v]; document.querySelectorAll('[data-v]').forEach((b) => b.tagName === 'BUTTON' && b.setAttribute('aria-pressed', b.dataset.v === v));
  $('mockpick').textContent = picked === v ? `✓ Idea ${v}` : `Choose ${v}`; $('mockpick').setAttribute('aria-pressed', picked === v);
};
show();
try { await import('./main.js'); } catch (e) { $('mocksay').textContent = 'The mock-up did not load: ' + e.message; throw e; }
 if (globalThis.mockStart) await (await import('./library.js')).begin(); globalThis.mock.track();
$('mockbar').addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
  if (b.dataset.v) { v = b.dataset.v; keep('v', v); show(); globalThis.mock.open('choose', true); globalThis.mock.track(); return; }
  picked = picked === v ? '' : v; keep('picked', picked); show();
  try { if (db) await db.doc('answers/idea').set({ v: picked }); globalThis.mock.say(!picked ? 'Choice taken back.' : db ? `Idea ${picked} is saved as your choice.` : `Idea ${picked} is kept in this browser only.`); } catch { globalThis.mock.say('Not saved. Please tell me in the chat.'); }
});
try { db = await (window.claude?.use?.('db') ?? null); db?.collection('answers').onSnapshot((s) => { if (s.metadata?.fromCache) return; const x = s.docs.find((q) => q.id === 'idea'); if (x) { picked = String(x.data().v || ''); show(); } }, (e) => { console.warn(e); db = null; }); } catch (e) { console.warn(e); }
