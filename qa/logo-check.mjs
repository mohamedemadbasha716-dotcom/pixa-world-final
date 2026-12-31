import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const pg=await ctx.newPage();
const failed=[]; pg.on('requestfailed',r=>failed.push('FAILED '+r.url().replace(BASE,'')+' '+(r.failure()?.errorText||'')));
pg.on('response',r=>{if(r.status()>=400) failed.push(r.status()+' '+r.url().replace(BASE,''));});
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.tw-leo-bar',{timeout:120000});
await pg.waitForTimeout(2500);
const info=await pg.evaluate(()=>{
  const l=document.querySelector('.tw-logo');
  if(!l) return {none:true};
  const cs=getComputedStyle(l);
  const img=l.querySelector('img');
  const r=l.getBoundingClientRect();
  return {html:l.outerHTML.slice(0,300), bg:cs.backgroundImage.slice(0,120), rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],
          img: img?{src:img.getAttribute('src'), complete:img.complete, w:img.naturalWidth, h:img.naturalHeight}:null};
});
await pg.screenshot({path:'/downloads/logo-frame.png'});
console.log(JSON.stringify({info, failed}));
await br.close();
