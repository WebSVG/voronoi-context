// Draws three places for the gallery into the real editor and takes pictures. Needs Chrome, and a web server on the folder above voronoi.
// node place.mjs http://127.0.0.1:8123
import { browser } from './chrome.mjs';
const root = process.argv[2], out = new URL('../page/', import.meta.url).pathname.replace(/^\/(\w:)/, '$1');
const inject = (kind, phone) => `(async()=>{
 const $=(i)=>document.getElementById(i),q=(s)=>document.querySelector(s),W=(t)=>new Promise(r=>setTimeout(r,t));
 localStorage.clear(); q('[data-do=reset]').click(); await W(300);
 q('[data-do=library]').click(); await W(300); q('[data-shape=A05]').click(); await W(500);
 q('[data-do=library]').click(); q('[data-tab=patterns]').click(); await W(1800);
 const pats=[...document.querySelectorAll('[data-skin]')].map(e=>[e.querySelector('b').textContent,e.querySelector('.libpic').innerHTML]);
 q('[data-skin=giraffe]').click(); await W(500); q('[data-set="look:both"]').click(); await W(400); $('note').hidden=true;
 const ico={s:'M4 24V14a12 10 0 0 1 24 0V24Z',p:'M4 9L11 4L17 9L14 16L6 16ZM20 6L28 5L29 14L20 15ZM9 19L17 18L20 24L10 25ZM22 18L29 17L27 24Z',r:'M16 3L19 11L28 14L19 17L16 25L13 17L4 14L13 11Z',a:'M4 8H28M4 20H28M11 4V12M21 16V24'};
 const I=(k,w=22)=>'<svg width="'+w+'" height="'+w*.88+'" viewBox="0 0 32 28"><path d="'+ico[k]+'" fill="currentColor" fill-opacity=".3" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
 const T=[['s','Shapes'],['p','Patterns'],['r','Ready designs']];
 q('.lib').remove();
 const tile=([t,s],on,h=74)=>'<button class="t" style="padding:5px;gap:2px;'+(on?'outline:2.5px solid var(--go);outline-offset:-1px':'')+'"><span style="display:block;width:100%;height:'+h+'px">'+s.replace('<svg','<svg style="width:100%;height:100%"')+'</span><span style="font-size:12px;white-space:nowrap">'+t+'</span></button>';
 const seg=(l,on,x='')=>'<div class="seg" style="'+x+'">'+l.map(t=>'<button aria-pressed="'+(t===on)+'">'+t+'</button>').join('')+'</div>';
 if('${kind}'==='1'){
  const bar=document.createElement('div'); bar.style.cssText='display:flex;gap:6px;align-items:center;padding:7px ${phone ? 8 : 16}px;border-bottom:1px solid var(--line);background:hsl(205 38% 95%)';
  bar.innerHTML=(${phone}?'':'<b style="font-weight:600;margin-right:4px">Choose by picture</b>')+T.map(([k,t])=>'<button class="b" style="display:flex;align-items:center;justify-content:center;gap:6px;${phone ? 'flex:1 1 auto;padding:0 7px;white-space:nowrap' : ''}">'+I(k,18)+t+'</button>').join('');
  q('.bar').after(bar);
 }
 if('${kind}'==='2'||'${kind}'==='2b'){
  const choose='${kind}'==='2', sw=(x)=>'<div class="seg" style="'+x+'">'+[['r','Choose'],['a','Adjust']].map(([k,t],i)=>'<button style="display:flex;align-items:center;justify-content:center;gap:8px;font-weight:600;min-height:38px" aria-pressed="'+((i===0)===choose)+'">'+I(k,18)+t+'</button>').join('')+'</div>';
  const grid='<div style="padding:10px ${phone ? 10 : 16}px"><p class="hint" style="margin:0 0 8px">Changes the cells and their colours. Your outline stays.</p><div style="display:grid;grid-template-columns:repeat(${phone ? 4 : 3},minmax(0,1fr));gap:${phone ? 6 : 8}px">'+pats.map((p,i)=>tile(p,i===0,${phone ? 62 : 92})).join('')+'</div></div>';
  if(${phone}){
   const d=document.createElement('div'); d.innerHTML=sw('margin:6px 10px 0'); d.style.cssText='grid-area:2/1;background:var(--card);border-top:1px solid var(--line)'; document.body.append(d);
   document.body.style.gridTemplate='minmax(0,50%) auto auto minmax(0,1fr)/minmax(0,1fr)'; $('rail').style.gridArea='3/1'; $('rail').style.borderTop=0; q('aside').style.gridArea='4/1';
   if(choose){ $('rail').innerHTML=T.map(([k,t],i)=>'<button class="even '+(i===1?'in':'')+'" style="--v:'+(i===1?1:0)+'">'+I(k,24)+t+'</button>').join(''); $('panel').innerHTML='<div class="even" style="background:hsl(205 38% 98%)">'+grid+'</div>'; }
  } else {
   const d=document.createElement('div'); d.innerHTML=sw(''); d.style.cssText='padding:10px 16px;border-bottom:1px solid var(--line);background:var(--card);z-index:2;position:relative'+(choose?'':';margin-right:0'); q('aside').prepend(d);
   if(choose){ $('panel').innerHTML='<div style="padding:12px 16px 0">'+seg(T.map(x=>x[1]),'Patterns')+'</div>'+grid; $('panel').style.marginRight=0; $('links').style.display='none'; $('rail').style.visibility='hidden'; document.body.style.gridTemplateColumns='minmax(0,1fr) 458px 0'; }
  }
 }
 if('${kind}'==='3'){
  if(${phone}){
   const d=document.createElement('div'); d.style.cssText='background:var(--card);border-top:1px solid var(--line);padding:6px 8px 4px'; d.innerHTML=seg(T.map(x=>x[1]),'Patterns')+'<div style="display:grid;grid-auto-flow:column;grid-auto-columns:80px;gap:6px;overflow:hidden;margin-top:6px;padding:2px">'+pats.map((p,i)=>tile(p,i===0,50)).join('')+'</div>'; q('main').append(d);
   document.body.style.gridTemplate='minmax(0,64%) auto minmax(0,1fr)/minmax(0,1fr)';
  } else {
   const d=document.createElement('div'); d.style.cssText='position:relative;grid-column:1;grid-row:1;background:var(--card);border-right:1px solid var(--line);padding:10px;overflow:hidden;display:flex;flex-direction:column;gap:8px';
   d.innerHTML='<div class="seg" style="flex:none;flex-direction:column">'+T.map(([k,t],i)=>'<button style="border-right:0;border-bottom:1px solid var(--line);text-align:left;display:flex;gap:8px;align-items:center" aria-pressed="'+(i===1)+'">'+I(k,18)+t+'</button>').join('')+'</div><div style="display:grid;gap:8px">'+pats.map((p,i)=>tile(p,i===0,88)).join('')+'</div>';
   document.body.append(d); document.body.style.gridTemplateColumns='168px minmax(0,1fr) 380px 78px'; q('main').style.gridArea='1/2'; q('aside').style.gridColumn=3; $('rail').style.gridColumn=4;
  }
 }
 await W(700); if('${kind}'!=='2') { const o=$('rail-outline'); if(o) o.click(); await W(900); } dispatchEvent(new Event('resize')); await W(400);
 return document.documentElement.scrollWidth+'/'+innerWidth;
})()`;
const all = [['1', 0], ['2', 0], ['2b', 0], ['3', 0], ['1', 1], ['2', 1], ['2b', 1], ['3', 1]];
await Promise.all([0, 1].map(async (lane) => {
  const b = await browser(9391 + lane);
  for (const [k, phone] of all.filter((x) => x[1] === lane)) {
    const p = await (phone ? b.open(root + '/voronoi/', 390, 844, { scale: 2, mobile: true }) : b.open(root + '/voronoi/', 1366, 820, { scale: 1.5 }));
    console.log(k, phone, await p.js(inject(k, !!phone)), p.errors.length); await p.shot(`${out}${phone ? 'phone' : 'desk'}-${k}.png`); await p.close();
  }
  b.close();
}));
process.exit();
