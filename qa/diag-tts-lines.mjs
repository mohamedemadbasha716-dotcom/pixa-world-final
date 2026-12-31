import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const lesson=process.argv[2]||'g1u1l1';
const U=`${B}/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=${lesson}`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
let cur={card:'',w:''};
const upd=async()=>{cur=await pg.evaluate(()=>({card:document.querySelector('[data-card]')?.getAttribute('data-card')||'',w:document.querySelector('.c4-word')?.textContent?.slice(0,24)||''}))};
pg.on('request',r=>{if(r.url().includes('/api/tts')){const u=decodeURIComponent(r.url().replace(B,''));console.error('TTSHIT card='+cur.card+' word="'+cur.w+'" text='+u.slice(0,120));}});
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});await pg.waitForTimeout(2000);
const DL=Date.now()+80000;
for(let i=0;i<80;i++){
  if(Date.now()>DL){console.error('deadline');break}
  await upd();
  await pg.evaluate(()=>{const b=document.querySelector('#tw-snd');if(b)b.click()});
  await pg.waitForTimeout(700);
  const o=await pg.evaluate(()=>{const b=[...document.querySelectorAll('.c4-opt')].filter(e=>e.offsetParent)[0];if(b){b.click();return true}const c=document.querySelector('#tw-check');if(c&&!c.disabled){c.click();return true}return false});
  if(!o){await pg.evaluate(()=>{const i=[...document.querySelectorAll('input')].filter(e=>e.offsetParent)[0];if(i&&!i.value){i.value=document.querySelector('.c4-word')?.textContent||'';i.dispatchEvent(new Event('input',{bubbles:true}))}});}
  await pg.waitForTimeout(400);
  if(await pg.evaluate(()=>!!document.querySelector('.finished'))){console.error('finished');break}
}
await br.close();
