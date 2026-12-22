import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
const p=await c.newPage();
await p.goto('http://localhost:3159/api/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos/play?practice=1&map=1&identity=1&lesson=g4u2l1',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(7000);
const html=await p.evaluate(()=>{const c=document.querySelector('.tw-card'); return c?c.outerHTML:'NO CARD'});
console.log(html.slice(0,700));
await b.close();
