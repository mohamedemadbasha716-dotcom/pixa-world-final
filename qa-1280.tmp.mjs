import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:1280,height:720},deviceScaleFactor:1});
const p=await c.newPage();
await p.goto('http://localhost:3155/api/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos/play?practice=1&map=1&identity=1&lesson=g4u2l1',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(7000);
await p.screenshot({path:'/downloads/1280-card.png'});
console.log((await p.evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ').slice(0,160));
await b.close();
