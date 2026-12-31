import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const pg=await ctx.newPage();
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.tw-leo-bar',{timeout:120000});
await pg.waitForTimeout(2000);
const info=await pg.evaluate(()=>{
  const img=document.querySelector('.tw-logo img');
  const cs=getComputedStyle(img); const r=img.getBoundingClientRect();
  return {display:cs.display,opacity:cs.opacity,visibility:cs.visibility,w:cs.width,h:cs.height,rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],
          objectFit:cs.objectFit, zIndex:cs.zIndex, filter:cs.filter.slice(0,60)};
});
await pg.screenshot({path:'/downloads/logo-crop.png', clip:{x:720,y:0,width:60,height:60}});
console.log(JSON.stringify(info));
await br.close();
