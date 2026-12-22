import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
await c.addInitScript(()=>localStorage.setItem('pixa_a2hs_installed','1'));
const p=await c.newPage();
await p.goto('http://localhost:3144/g3demo-k7m4rq2xw9vtsh5dn8cb3jlpy6eauf1',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(2500);
await p.locator('.u-pin').nth(0).click({force:true});
await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{
  const el=[...document.querySelectorAll('p')].find(x=>/Let's Learn/.test(x.textContent||''));
  const hdr=document.querySelector('header');
  const b=el?.getBoundingClientRect(); const hb=hdr?hdr.getBoundingClientRect().bottom:0;
  return {text:el?.textContent, box:b?{top:Math.round(b.top),bottom:Math.round(b.bottom)}:null, headerBottom:Math.round(hb), dir:el?getComputedStyle(el).direction:null};
});
console.log(JSON.stringify(r));
await p.screenshot({path:'/downloads/title-fix-390.png'});
await b.close();
