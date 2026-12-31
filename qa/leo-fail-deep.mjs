import {chromium} from 'playwright';
const BASE='http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const pg=await (await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.route('**/api/tts*', r=>r.abort('failed'));
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.c4',{timeout:120000});
await pg.waitForTimeout(1200);
const seen=[];
for(let i=0;i<4;i++){
  const w=await pg.evaluate(()=>document.querySelector('.c4-word')?.textContent?.trim()||'');
  const take=await pg.evaluate(()=>document.querySelector('#tw-leo-bar-snd')?.getAttribute('data-take'));
  seen.push({i,w,hasTake:!!take});
  if(!take){ await pg.waitForTimeout(1200);
    const st=await pg.evaluate(()=>({on:document.querySelector('.tw-leo-bar')?.classList.contains('on'), text:document.querySelector('.tw-leo-bar span')?.textContent}));
    await pg.screenshot({path:'/downloads/leo-fail.png'});
    // the card must still work
    await pg.evaluate(()=>document.querySelector('#tw-snd')?.click());
    await pg.waitForSelector('[data-card="write"]',{timeout:15000}).catch(()=>{});
    await pg.evaluate((word)=>{const el=document.querySelector('#tw-in');if(el){const s=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;s.call(el,word);el.dispatchEvent(new Event('input',{bubbles:true}))}},w);
    await pg.waitForTimeout(300);
    const enabled=await pg.evaluate(()=>{const c=document.querySelector('#tw-check');return c?!c.disabled:null});
    await pg.evaluate(()=>document.querySelector('#tw-check')?.click());
    const advanced=await pg.waitForSelector('[data-card="choose"]',{timeout:8000}).then(()=>true).catch(()=>false);
    console.log(JSON.stringify({seen,state:st,enabled,advanced}));
    await br.close(); process.exit(0);
  }
  await pg.evaluate(()=>document.querySelector('#tw-snd')?.click());
  await pg.waitForSelector('[data-card="write"]',{timeout:15000}).catch(()=>{});
  await pg.evaluate((word)=>{const el=document.querySelector('#tw-in');if(el){const s=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;s.call(el,word);el.dispatchEvent(new Event('input',{bubbles:true}))}},w);
  await pg.waitForTimeout(300);
  await pg.evaluate(()=>document.querySelector('#tw-check')?.click());
  await pg.waitForSelector('[data-card="choose"]',{timeout:15000}).catch(()=>{});
  await pg.waitForTimeout(500);
  await pg.evaluate(()=>document.querySelector('.c4-opt')?.click());
  await pg.waitForSelector('[data-card="say"]',{timeout:15000}).catch(()=>{});
  await pg.waitForTimeout(500);
  await pg.evaluate(()=>document.querySelector('#tw-skip')?.click());
  await pg.waitForTimeout(1800);
}
console.log(JSON.stringify({seen,note:'never reached a word without a take'}));
await br.close();
