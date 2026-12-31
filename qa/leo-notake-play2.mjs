import {chromium} from 'playwright';
const BASE='http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u2l1';
const br=await chromium.launch();
const pg=await (await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
const tts=[]; pg.on('request',r=>{if(r.url().includes('/api/tts')) tts.push(decodeURIComponent(r.url().split('text=')[1]||''));});
const resp=[]; pg.on('response',r=>{if(r.url().includes('/api/tts')) resp.push(r.status()+':'+r.headers()['content-type']);});
await pg.addInitScript(()=>{window.__play=[];const p=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){const s=this;const r=p.apply(this,arguments);
    if(r&&r.then)r.then(()=>window.__play.push('ok:'+(s.src.startsWith('blob:')?'blob':s.src.split('/').pop())),()=>window.__play.push('blocked:'+(s.src.startsWith('blob:')?'blob':s.src.split('/').pop())));return r;};});
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.tw-leo-bar',{timeout:120000});
const snaps=[];
for(let i=0;i<6;i++){
  await pg.waitForTimeout(2000);
  const s=await pg.evaluate(()=>({t:Date.now(),plays:[...window.__play], on:document.querySelector('.tw-leo-bar')?.classList.contains('on'), cache:Object.keys(window.__pixaVoice.ttsCache||{}).length}));
  snaps.push(s);
  if(s.plays.some(x=>x.includes('blob'))){ await pg.screenshot({path:'/downloads/leo-notake-live.png'}); break; }
}
console.log(JSON.stringify({tts,resp,snaps}));
await br.close();
