// tiny headless Chrome driver: open(url,w,h,{dark,mobile,scale}) -> {js, shot, close}
import { spawn } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path';
const CH='C:/Program Files/Google/Chrome/Application/chrome.exe';
export async function browser(port=9333){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cdp-'));
  const p=spawn(CH,['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+dir,'--no-first-run','--hide-scrollbars','about:blank'],{stdio:'ignore'});
  let ok; for(let i=0;i<50&&!ok;i++){await new Promise(r=>setTimeout(r,200));ok=await fetch(`http://127.0.0.1:${port}/json/version`).then(r=>r.json()).catch(()=>0)}
  return {close:()=>p.kill(), open:async(url,w,h,o={})=>{
    const t=await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'}).then(r=>r.json());
    const ws=new WebSocket(t.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
    let id=0;const wait=new Map(),errors=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)wait.get(m.id)(m);else if(m.method==='Runtime.exceptionThrown')errors.push(JSON.stringify(m.params.exceptionDetails).slice(0,400))};
    const send=(method,params={})=>new Promise(r=>{wait.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
    await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Network.setCacheDisabled',{cacheDisabled:true});
    await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:o.scale||1,mobile:!!o.mobile});
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:o.dark?'dark':'light'}]});
    if(o.mobile)await send('Emulation.setTouchEmulationEnabled',{enabled:true});
    await send('Page.navigate',{url});await new Promise(r=>setTimeout(r,o.wait||1500));
    const js=async(s)=>{const r=await send('Runtime.evaluate',{expression:s,awaitPromise:true,returnByValue:true});return r.result.exceptionDetails?'ERR '+JSON.stringify(r.result.exceptionDetails).slice(0,400):r.result.result.value};
    return{send,js,errors,shot:async(f,full)=>{const r=await send('Page.captureScreenshot',{format:f.endsWith('jpg')?'jpeg':'png',captureBeyondViewport:!!full,...(full?{clip:{x:0,y:0,width:w,height:await js('document.documentElement.scrollHeight'),scale:1}}:{})});fs.writeFileSync(f,Buffer.from(r.result.data,'base64'))},clip:async(f,x,y,w,h)=>{const r=await send('Page.captureScreenshot',{format:'png',clip:{x,y,width:w,height:h,scale:1}});fs.writeFileSync(f,Buffer.from(r.result.data,'base64'))},close:()=>send('Page.close')};
  }};
}
