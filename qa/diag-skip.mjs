import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});await pg.waitForTimeout(1500);
// get to the say card quickly: press snd + answer until #tw-skip appears
for(let i=0;i<40;i++){
  if(await pg.evaluate(()=>!!document.querySelector('#tw-skip')&&document.querySelector('#tw-skip').offsetParent!==null)) break;
  await pg.evaluate(()=>{const b=document.querySelector('#tw-snd');if(b)b.click()});await pg.waitForTimeout(400);
  await pg.evaluate(()=>{const b=[...document.querySelectorAll('.c4-opt')].filter(e=>e.offsetParent)[0];if(b)b.click();
    const c=document.querySelector('#tw-check');if(c&&!c.disabled)c.click();
    const i=[...document.querySelectorAll('input')].filter(e=>e.offsetParent)[0];if(i&&!i.value){i.value=document.querySelector('.c4-word')?.textContent||'';i.dispatchEvent(new Event('input',{bubbles:true}))}});
  await pg.waitForTimeout(400);
}
const box=await pg.evaluate(()=>{const s=document.querySelector('#tw-skip');if(!s)return null;const r=s.getBoundingClientRect();
 const cx=r.x+r.width/2, cy=r.y+r.height/2; const el=document.elementFromPoint(cx,cy);
 return {rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)], atCenter:el?el.tagName+'.'+(el.className||'').toString().slice(0,30)+'#'+el.id:null, text:(s.textContent||'').trim()}});
let clickErr=null;
try{ await pg.locator('#tw-skip').first().click({timeout:4000}); }catch(e){ clickErr=String(e.message).slice(0,200); }
await pg.waitForTimeout(2500);
const after=await pg.evaluate(()=>({card:document.querySelector('[data-card]')?.getAttribute('data-card')||'',w:document.querySelector('.c4-word')?.textContent?.slice(0,20)||'',
 skipStill:!!document.querySelector('#tw-skip'),fin:!!document.querySelector('.finished'),text:(document.body.innerText||'').replace(/\s+/g,' ').slice(0,200)}));
console.log(JSON.stringify({box,clickErr,after},null,1));
await br.close();
