import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=B+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.addInitScript(()=>{window.__plays=[];const p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){const s=this;window.__plays.push((s.currentSrc||s.src).split('/').pop());return p.apply(this,arguments)}});
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});await pg.waitForTimeout(2500);
const st=()=>pg.evaluate(()=>({card:document.querySelector('[data-card]')?.getAttribute('data-card'),w:document.querySelector('.c4-word')?.textContent?.slice(0,22),
 gloss:document.querySelector('.c4-gloss')?.textContent?.slice(0,18),fin:!!document.querySelector('.finished'),
 inputs:[...document.querySelectorAll('input')].filter(i=>i.offsetParent).length, opts:document.querySelectorAll('.c4-opt').length,
 plays:window.__plays.length}));
const out=[];
for(let i=0;i<12;i++){ await pg.click('#tw-snd').catch(()=>{}); await pg.waitForTimeout(1400); out.push(await st()); }
console.log(JSON.stringify(out));
await br.close();
