import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const out=[];
for(const [w,h,tag] of [[1280,720,'1280x720'],[390,844,'390x844']]){
 for(const motion of ['reduce','no-preference']){
  const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:motion,deviceScaleFactor:1});
  const pg=await ctx.newPage();
  await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
  await pg.waitForSelector('.c4',{timeout:120000}); await pg.waitForTimeout(2000);
  await pg.evaluate(()=>document.querySelector('#tw-snd')?.click());
  await pg.waitForSelector('[data-card="write"]',{timeout:20000}).catch(()=>{});
  await pg.waitForTimeout(1200);
  const d=await pg.evaluate(()=>{
    const R=el=>{if(!el)return null;const r=el.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]};
    const row=document.querySelector('.c4-row');
    const cards=[...document.querySelectorAll('.c4-row>.c4')].map(c=>({cls:c.className,disp:getComputedStyle(c).display,rect:R(c)}));
    const chk=document.querySelector('#tw-check');
    const cr=R(chk);
    return {row:R(row),cards,check:cr,
      checkInView: cr ? (cr[1]>=0 && cr[1]+cr[3]<=innerHeight) : null,
      scrollH:document.documentElement.scrollHeight, innerH:innerHeight, innerW:innerWidth,
      canScroll:document.documentElement.scrollHeight>innerHeight+1};
  });
  await pg.screenshot({path:`/downloads/wm-${tag}-${motion}.png`});
  out.push({tag,motion,...d});
  await ctx.close();
 }
}
await br.close();
console.log(JSON.stringify(out,null,0));
