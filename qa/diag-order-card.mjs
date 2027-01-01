// Walk a lesson and measure every sentence-order card: does it fit the viewport?
import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const lesson=process.argv[2]||'g4u7l1';
const size=process.argv[3]||'1280x720';
const [W,H]=size.split('x').map(Number);
const U=`${B}/api/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos/play?practice=1&map=1&identity=1&lesson=${lesson}`;
const br=await chromium.launch();
const pg=await(await br.newContext({viewport:{width:W,height:H},reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForSelector('#main',{timeout:90000});
await pg.waitForTimeout(1500);
const seen=[];
const measure=async()=>pg.evaluate(()=>{
  const bank=document.querySelector('.tw-bank');
  if(!bank) return null;
  const card=document.querySelector('.tw-card')||document.querySelector('#main > *');
  const r=(card||bank).getBoundingClientRect();
  const words=[...document.querySelectorAll('.tw-w')].map(b=>b.textContent.trim());
  const de=document.documentElement;
  return {words, rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],
    cardH:Math.round((card?card.scrollHeight:0)), docScrollH:de.scrollHeight, viewH:innerHeight,
    bodyOverflowY:getComputedStyle(document.body).overflowY,
    mainOverflow:getComputedStyle(document.querySelector('#main')||document.body).overflowY,
    top:Math.round(r.top), bottom:Math.round(r.bottom)};
});
for(let i=0;i<500;i++){
  const m=await measure();
  if(m){
    seen.push({i,...m});
    console.log('ORDER at step '+i+' words='+m.words.join(' ')+' rect='+JSON.stringify(m.rect)+' cardH='+m.cardH+' doc='+m.docScrollH+' vh='+m.viewH);
    if(m.words.join(' ').toLowerCase().includes('fisherman')){
      await pg.screenshot({path:'/downloads/order-fisherman-'+size+'.png'});
      const full=await pg.evaluate(()=>({html:(document.querySelector('.tw-card')||document.querySelector('#main')).outerHTML.slice(0,1500)}));
      console.log('TARGET '+JSON.stringify({...m,html:full.html}));
      break;
    }
    try{ await pg.locator('#tw-skip').first().click({timeout:1200}); }catch{ try{ await pg.locator('#tw-next').first().click({timeout:1200}); }catch{ await pg.waitForTimeout(300);} }
    await pg.waitForTimeout(700);
    continue;
  }
  // not an order card: answer/advance like the walk
  await pg.evaluate(()=>{
    const o=[...document.querySelectorAll('.c4-opt')].filter(e=>e.getBoundingClientRect().width>0)[0];
    if(o){o.click();return}
    const inp=[...document.querySelectorAll('input')].filter(e=>e.getBoundingClientRect().width>0)[0];
    if(inp&&!inp.value){inp.value=document.querySelector('.c4-word')?.textContent||document.querySelector('.tw-word')?.textContent||'';inp.dispatchEvent(new Event('input',{bubbles:true}));const c=document.querySelector('#tw-check');if(c&&!c.disabled)c.click();return}
    const n=document.querySelector('#tw-next');if(n&&!n.disabled){n.click();return}
    const s=document.querySelector('#tw-snd');if(s){s.click();return}
  });
  await pg.waitForTimeout(650);
  if(await pg.evaluate(()=>!!document.querySelector('#tw-skip'))){ try{await pg.locator('#tw-skip').first().click({timeout:1000});}catch{} }
  if(await pg.evaluate(()=>!!document.querySelector('.finished'))) { console.log('finished at step '+i); break; }
}
console.log('orders seen: '+seen.length);
await br.close();
