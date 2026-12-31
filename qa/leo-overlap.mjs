import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const pg=await ctx.newPage();
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.c4',{timeout:120000}); await pg.waitForTimeout(3000);
const r=await pg.evaluate(()=>{
  const bar=document.querySelector('.tw-leo-bar');
  const b=bar.getBoundingClientRect();
  const cx=Math.round(b.x+b.width/2), cy=Math.round(b.y+b.height/2);
  const top=document.elementFromPoint(cx,cy);
  const hud=document.querySelector('.tw-hud')||document.querySelector('header');
  const h=hud?hud.getBoundingClientRect():null;
  return {bar:[Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)],
          hud:h?[Math.round(h.x),Math.round(h.y),Math.round(h.width),Math.round(h.height)]:null,
          topElementAtBarCentre: top? (top.tagName+'.'+String(top.className).slice(0,50)) : null,
          barZ:getComputedStyle(bar).zIndex, hudZ:hud?getComputedStyle(hud).zIndex:null};
});
console.log(JSON.stringify(r));
await br.close();
