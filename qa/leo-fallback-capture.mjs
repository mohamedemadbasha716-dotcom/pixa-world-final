import {chromium} from 'playwright';
const BASE='http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const pg=await (await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
let ttsHits=[]; pg.on('request',r=>{if(r.url().includes('/api/tts')) ttsHits.push(decodeURIComponent(r.url().split('text=')[1]||'').slice(0,40));});
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.c4',{timeout:120000});
await pg.waitForTimeout(1500);
const log=[];
for (let i=0;i<5;i++){
  const w=await pg.evaluate(()=>document.querySelector('.c4-word')?.textContent?.trim()||'');
  const bar=await pg.evaluate(()=>document.querySelector('.tw-leo-bar')?.textContent?.trim()||'');
  const line=await pg.evaluate(()=>document.querySelector('.tw-leo-bar')?.getAttribute('data-line')||'');
  log.push({i,word:w,bar,line,tts:ttsHits.length});
  if(ttsHits.length){ await pg.screenshot({path:'/downloads/leo-fallback.png'}); const b=await pg.evaluate(()=>{const r=document.querySelector('.tw-leo-bar').getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)];});
    await pg.screenshot({path:'/downloads/leo-fallback-bar.png', clip:{x:b[0]-10,y:b[1]-10,width:b[2]+20,height:b[3]+20}}); break; }
  await pg.evaluate(()=>document.querySelector('#tw-snd')?.click());
  await pg.waitForSelector('[data-card="write"]',{timeout:15000}).catch(()=>{});
  await pg.evaluate((word)=>{const i=document.querySelector('#tw-in');if(i){const s=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;s.call(i,word);i.dispatchEvent(new Event('input',{bubbles:true}))}},w);
  await pg.waitForTimeout(300);
  await pg.evaluate(()=>document.querySelector('#tw-check')?.click());
  await pg.waitForSelector('[data-card="choose"]',{timeout:15000}).catch(()=>{});
  await pg.waitForTimeout(600);
  await pg.evaluate(()=>document.querySelector('.c4-opt')?.click());
  await pg.waitForSelector('[data-card="say"]',{timeout:15000}).catch(()=>{});
  await pg.waitForTimeout(600);
  await pg.evaluate(()=>document.querySelector('#tw-skip')?.click());
  await pg.waitForTimeout(1800);
}
console.log(JSON.stringify({log,ttsHits}));
await br.close();
