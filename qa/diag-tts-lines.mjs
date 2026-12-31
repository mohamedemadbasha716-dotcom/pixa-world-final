import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const lesson=process.argv[2]||'g1u1l1';
const U=`${B}/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=${lesson}`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
const hits=[];
pg.on('request',r=>{if(r.url().includes('/api/tts')){let b='';try{b=r.postData()||''}catch{};hits.push({u:r.url().replace(B,''),b:b.slice(0,200)});console.error('TTSHIT '+b.slice(0,160))}});
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});await pg.waitForTimeout(2000);
const clickSnd=()=>pg.evaluate(()=>{const b=document.querySelector('#tw-snd');if(b){b.click();return true}return false});
const snap=()=>pg.evaluate(()=>({card:document.querySelector('[data-card]')?.getAttribute('data-card'),w:document.querySelector('.c4-word')?.textContent?.slice(0,22)||'',fin:!!document.querySelector('.finished')}));
const seen=new Set();
const DL=Date.now()+85000;
for(let i=0;i<120;i++){ if(Date.now()>DL){console.error('deadline');break;}
  const s=await snap(); if(s.fin) break;
  await clickSnd(); await pg.waitForTimeout(700);
  const o=await pg.evaluate(()=>{const b=[...document.querySelectorAll('.c4-opt')].filter(e=>e.offsetParent)[0];if(b){b.click();return true}const c=document.querySelector('#tw-check');if(c&&!c.disabled){c.click();return true}return false});
  if(!o){await pg.evaluate(()=>{const i=[...document.querySelectorAll('input')].filter(e=>e.offsetParent)[0];if(i&&!i.value){i.value=document.querySelector('.c4-word')?.textContent||'';i.dispatchEvent(new Event('input',{bubbles:true}))}});}
  await pg.waitForTimeout(500);
}
console.log(JSON.stringify({lesson,hits:hits.length,bodies:[...new Set(hits.map(h=>h.b))],urls:[...new Set(hits.map(h=>h.u))]},null,1));
await br.close();
