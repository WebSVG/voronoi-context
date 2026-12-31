// Draws the two menu mock-ups into the real editor and takes pictures. Needs Chrome, and a web server on the folder above voronoi and voronoi-context.
// node menu.mjs http://127.0.0.1:8123   The page code must be in voronoi-context/.cache/pat (page/*.js and voronoi/engine).
import { browser } from './chrome.mjs';
const root = process.argv[2], out = new URL('../page/', import.meta.url).pathname.replace(/^\/(\w:)/, '$1');
const inject = (kind, phone) => `(async()=>{
 const { PATTERNS, make } = await import('${root}/voronoi-context/.cache/pat/patterns.js'), E = await import('${root}/voronoi-context/.cache/pat/engine/index.js');
 const $=(i)=>document.getElementById(i);
 const draw=(d,x='')=>{const o=E.pattern(d,d.region);return '<svg '+x+' viewBox="0 0 '+d.w+' '+d.h+'"><path fill="'+d.bar+'" d="'+o.region.map(r=>E.ringPath(r)).join('')+'"/>'+o.cells.map(c=>'<path fill="'+d.fill[c.i]+'" d="'+c.paths.map(p=>E.toPath(p)).join('')+'"/>').join('')+'</svg>'};
 const P=(id)=>PATTERNS.find(p=>p.id===id), box=(w,h)=>({w,h,region:E.outline('rect',w,h)});
 const minis=['giraffe','turtle','crocodile','honey','fish','glass'].map(i=>'<span style="padding:0;overflow:hidden">'+draw(make(P(i),box(60,48),{dense:.35}),'preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block"')+'</span>').join('');
 const lib='<button class="lib"><span class="minis">'+minis+'</span><span class="libname">Pattern library <span>'+PATTERNS.length+' patterns</span></span></button>';
 const c=P('crocodile').col, sw=[...c].map(x=>'<input type="color" value="'+x+'" style="width:38px">').join('');
 const cols='<h3>Cells colours</h3><div class="f">'+sw+'<button class="b">+</button></div><div class="f"><button class="b grow">One colour</button><button class="b grow">Mix again</button></div><h3>Frame colour</h3><div class="f"><input type="color" value="#1d2414"><button class="b">White</button></div>';
 const seg=(l,on)=>'<div class="seg">'+l.map(t=>'<button aria-pressed="'+(t===on)+'">'+t+'</button>').join('')+'</div>';
 const what=seg(['Frame','Pieces','Both','Lines'],'Both')+'<p class="hint">Frame and pieces together, as a picture or an inlay in two materials.</p>';
 $('sum-make').textContent='Both';
 const by='<p class="hint">Crocodile places the cells. <a href="#" style="color:var(--deep)">Place them freely</a></p>', cells=$('bd-cells');
 for(const i of ['evenbox','densitybox','contrastbox']) $(i).classList.add('off');
 $('count').value=150;$('count-n').value=150;
 cells.querySelector('.r').insertAdjacentHTML('afterend',by); $('sum-cells').textContent='150, Crocodile';
 cells.querySelector('#check-follow').closest('label').classList.add('off'); cells.querySelector('#check-follow').closest('label').nextElementSibling.remove();
 if('${kind}'==='a'){ cells.insertAdjacentHTML('afterbegin',lib); $('bd-make').innerHTML=what+cols; }
 else {
  $('bd-make').innerHTML=what;
  const s=$('sec-outline').cloneNode(true); s.id='sec-pattern'; s.className='sec even'; s.querySelector('.hd').innerHTML='Pattern<span class="sum">Crocodile</span>'; s.querySelector('.bd').id='bd-pattern'; s.querySelector('.bd').hidden=false;
  s.querySelector('.bd').innerHTML=lib+'<h3>Take from it</h3>'+seg(['Cells and colours','Cells','Colours'],'Cells and colours')+cols;
  $('sec-outline').after(s);
  const r=$('rail-outline').cloneNode(true); r.id='rail-pattern'; r.innerHTML='<svg width="25" height="22" viewBox="0 0 32 28"><path d="M4 9L11 4L17 9L14 16L6 16ZM20 6L28 5L29 14L20 15ZM9 19L17 18L20 24L10 25ZM22 18L29 17L27 24Z" fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>Pattern'; $('rail-outline').after(r); r.className='even in'; r.style.setProperty('--v',1);
  document.querySelectorAll('.sec').forEach((e,i)=>{e.classList.remove('even','odd');e.classList.add(i%2?'odd':'even')});
  document.querySelectorAll('#rail button').forEach((e,i)=>{e.classList.remove('even','odd');e.classList.add(i%2?'odd':'even')});
  if(${phone}) $('rail-outline').classList.remove('in'),$('rail-outline').style.setProperty('--v',0);
 }
 $('links').style.display='none'; $('panel').style.marginRight=0;
 if(${phone}){ $('svg').style.visibility='hidden'; $('stage').insertAdjacentHTML('beforeend','<div style="position:absolute;inset:30px 24px 40px 30px;display:grid;place-items:center">'+draw(make(P('crocodile'),box(150,150)),'style="max-width:100%;max-height:100%;height:100%"')+'</div>'); await new Promise(r=>setTimeout(r,100)); $('panel').scrollTop=$('sec-${kind === 'a' ? 'cells' : 'pattern'}').offsetTop; }
 else { for(const i of ['size','bars','next','rare']) $('sec-'+i).style.display='none'; $('save').style.display='none'; await new Promise(r=>setTimeout(r,200)); const r=$('panel').getBoundingClientRect(); return [r.x, 0, r.width, $('sec-make').getBoundingClientRect().bottom]; }
})()`;
const b = await browser(9351);
for (const kind of ['a', 'b']) {
  const p = await b.open(root + '/voronoi/', 1900, 1300, { scale: 2 });
  const r = await p.js(inject(kind, false)); console.log(kind, r, p.errors); await p.clip(out + `menu-${kind}.png`, r[0], r[1], r[2], Math.ceil(r[3]));
  const q = await b.open(root + '/voronoi/', 390, 844, { scale: 2, mobile: true }); console.log(await q.js(inject(kind, true)), q.errors); await q.shot(out + `phone-${kind}.png`);
}
b.close(); process.exit();
