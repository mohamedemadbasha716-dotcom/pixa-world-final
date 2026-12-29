import {chromium} from 'playwright';
const BASE='https://pixa-world-git-feature-guide-layer-mo10.vercel.app';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',deviceScaleFactor:1});
const pg=await ctx.newPage();
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForSelector('.c4-boy img.w',{timeout:60000});
await pg.waitForTimeout(3400);
console.log(JSON.stringify(await pg.evaluate(()=>{
  const g=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();const cs=getComputedStyle(e);
    return {box:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],h:cs.height,flex:cs.flex,maxH:cs.maxHeight,ov:cs.overflowY};};
  return {card:g('.c4'),boy:g('.c4-boy'),fig:g('.c4-fig'),img:g('.c4-boy img.w'),
    cardVar:getComputedStyle(document.querySelector('.c4')).getPropertyValue('--c4h'),
    kids:[...document.querySelector('.c4').children].map(c=>c.className+':'+Math.round(c.getBoundingClientRect().height))};
}),null,1));
await pg.screenshot({path:'/downloads/mobile-390x844.png'});
await br.close();
