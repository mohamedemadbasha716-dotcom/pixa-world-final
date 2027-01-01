import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1`;
const br=await chromium.launch();
const pg=await(await br.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});await pg.waitForTimeout(1500);
// advance to the write card
for(let i=0;i<40;i++){
  const has=await pg.evaluate(()=>!!document.querySelector('.c4-field'));
  if(has) break;
  await pg.evaluate(()=>{const s=document.querySelector('#tw-snd');if(s)s.click()});
  await pg.waitForTimeout(500);
}
const d=await pg.evaluate(()=>{
  const f=document.querySelector('.c4-field'); const inp=f?f.querySelector('input'):null;
  const btn=[...document.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width>0).map(b=>({id:b.id,cls:(b.className||'').toString().slice(0,20),t:(b.textContent||'').trim().slice(0,14),box:[Math.round(b.getBoundingClientRect().x),Math.round(b.getBoundingClientRect().y),Math.round(b.getBoundingClientRect().width),Math.round(b.getBoundingClientRect().height)]}));
  return {field:!!f, input: inp?{type:inp.type,box:[Math.round(inp.getBoundingClientRect().x),Math.round(inp.getBoundingClientRect().y),Math.round(inp.getBoundingClientRect().width),Math.round(inp.getBoundingClientRect().height)]}:null, buttons:btn, vh:innerHeight, vw:innerWidth};
});
console.log(JSON.stringify({field:d.field,input:d.input,check:d.buttons.filter(b=>b.id==='tw-check')},null,1));
// try to answer it the way a child would and see whether the card moves
const before=await pg.evaluate(()=>document.querySelector('.c4-word')?.textContent?.trim());
try{ await pg.locator('input').first().fill(''); await pg.locator('input').first().type('Hello!',{delay:15}); }catch(e){ console.log('type fail', e.message.slice(0,80)); }
const val=await pg.evaluate(()=>document.querySelector('input')?.value);
try{ await pg.locator('#tw-check').tap({timeout:3000}); }catch(e){ try{ await pg.locator('#tw-check').click({timeout:3000}); }catch(e2){ console.log('click fail', e2.message.slice(0,80)); } }
await pg.waitForTimeout(1500);
const after=await pg.evaluate(()=>({word:document.querySelector('.c4-word')?.textContent?.trim(), hasField:!!document.querySelector('.c4-field'), fb:(document.querySelector('.c4-fb,.tw-fb')?.textContent||'').trim().slice(0,60)}));
console.log(JSON.stringify({val,before,after},null,1));
await pg.screenshot({path:'/downloads/phone-write-card.png'});
await br.close();
