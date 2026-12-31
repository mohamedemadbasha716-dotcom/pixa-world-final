import {chromium} from 'playwright';
const BASE='http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const pg=await (await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.route('**/api/tts*', r=>r.abort('failed'));
await pg.addInitScript(()=>{
  window.__log=[];
  const of=window.fetch;
  window.fetch=function(u,o){ const s=String(u); if(s.includes('/api/tts')){ window.__log.push('fetch:'+s.slice(0,50)); const p=of.apply(this,arguments); p.then(()=>window.__log.push('fetch-ok'),e=>window.__log.push('fetch-err:'+(e&&e.name))); return p; } return of.apply(this,arguments); };
});
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.c4',{timeout:120000});
await pg.waitForTimeout(1500);
await pg.evaluate(()=>document.querySelector('#tw-snd')?.click());
await pg.waitForSelector('[data-card="write"]',{timeout:15000}).catch(()=>{});
await pg.evaluate(()=>{const i=document.querySelector('#tw-in');if(i){const s=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;s.call(i,'Hello!');i.dispatchEvent(new Event('input',{bubbles:true}))}});
await pg.waitForTimeout(300);
await pg.evaluate(()=>document.querySelector('#tw-check')?.click());
await pg.waitForSelector('[data-card="choose"]',{timeout:15000}).catch(()=>{});
await pg.waitForTimeout(600);
await pg.evaluate(()=>document.querySelector('.c4-opt')?.click());
await pg.waitForSelector('[data-card="say"]',{timeout:15000}).catch(()=>{});
await pg.waitForTimeout(600);
await pg.evaluate(()=>document.querySelector('#tw-skip')?.click());
await pg.waitForTimeout(3000);
const out=await pg.evaluate(()=>({log:window.__log, on:document.querySelector('.tw-leo-bar')?.classList.contains('on'),
  text:document.querySelector('.tw-leo-bar span')?.textContent, take:document.querySelector('#tw-leo-bar-snd')?.getAttribute('data-take'),
  stage:document.querySelector('#tw-leo-bar-snd')?.getAttribute('data-audio'), cache:Object.keys(window.__pixaVoice.ttsCache||{})}));
console.log(JSON.stringify(out));
await br.close();
