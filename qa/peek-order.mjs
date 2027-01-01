import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos/play?practice=1&map=1&identity=1&lesson=g4u7l1`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForTimeout(4000);
const d=await pg.evaluate(()=>{const c=document.querySelector('.tw-card');const cs=c?getComputedStyle(c):null;
 return {hasCssRule:!!cs&&cs.overflowY==='auto',maxH:cs?cs.maxHeight:'',card:[c?Math.round(c.getBoundingClientRect().height):0],
  text:(document.body.innerText||'').replace(/\s+/g,' ').slice(0,120)};});
console.log(JSON.stringify(d));
await br.close();
