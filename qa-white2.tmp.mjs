import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
const p=await c.newPage();
await p.goto('http://localhost:3162/api/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos/play?practice=1&map=1&identity=1&lesson=g4u2l1',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(7000);
console.log(JSON.stringify(await p.evaluate(()=>{
  const out=[];
  for(const e of document.querySelectorAll('body,body>*,#main,.game,.game-world,.play-area')){
    const r=e.getBoundingClientRect(); const s=getComputedStyle(e);
    out.push([e.tagName+ (e.id?'#'+e.id:'') + (e.className?'.'+String(e.className).split(' ')[0]:''), Math.round(r.height), s.minHeight, s.backgroundImage.slice(0,30)]);
  }
  return out;
})));
await b.close();
