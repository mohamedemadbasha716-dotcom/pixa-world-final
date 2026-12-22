import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto('http://localhost:3161/api/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos/play?practice=1&map=1&identity=1&lesson=g4u2l1',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(7000);
console.log(JSON.stringify(await p.evaluate(()=>({
  vw:innerWidth, vh:innerHeight, scrollH:document.documentElement.scrollHeight,
  bodyH:document.body.getBoundingClientRect().height,
  bodyBg:getComputedStyle(document.body).backgroundColor,
  htmlBg:getComputedStyle(document.documentElement).backgroundColor,
  cardRect:(()=>{const e=document.querySelector('.tw-card');if(!e)return null;const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom,h:r.height}})(),
  bgEls:[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);return s.backgroundImage!=='none'}).slice(0,4).map(e=>{const r=e.getBoundingClientRect();return [e.className.toString().slice(0,26), Math.round(r.top), Math.round(r.height)]})
}))));
await p.screenshot({path:'/downloads/white-check.png'});
await b.close();
