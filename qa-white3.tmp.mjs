import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
for(const [w,h,tag] of [[390,844,'390'],[1280,720,'1280']]){
  const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1});
  const p=await c.newPage();
  await p.goto('http://localhost:3163/api/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos/play?practice=1&map=1&identity=1&lesson=g4u2l1',{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(7000);
  const info=await p.evaluate(()=>{const m=document.querySelector('#main');const g=document.querySelector('.game-world');return {main:Math.round(m.getBoundingClientRect().height),gw:g?Math.round(g.getBoundingClientRect().height):null,vh:innerHeight,scrollH:document.documentElement.scrollHeight}});
  console.log(tag, JSON.stringify(info));
  await p.screenshot({path:'/downloads/fill-'+tag+'.png'});
  await c.close();
}
await b.close();
