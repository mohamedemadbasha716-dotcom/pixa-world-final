import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
for(const [w,h,tag] of [[1280,720,'1280x720'],[390,844,'390x844']]){
 const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});
 const pg=await ctx.newPage();
 await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
 await pg.waitForSelector('.c4',{timeout:120000}); await pg.waitForTimeout(2500);
 const r=await pg.evaluate(()=>{
   const bar=document.querySelector('.tw-leo-bar'); if(!bar) return {bar:null};
   const b=bar.getBoundingClientRect();
   const cx=Math.round(b.x+b.width/2), cy=Math.round(b.y+b.height/2);
   const top=document.elementFromPoint(cx,cy);
   const inside = top && (bar.contains(top) || top===bar);
   const card=document.querySelector('.c4'); const cr=card?card.getBoundingClientRect():null;
   const overlapCard = cr ? !(b.right<cr.left||b.left>cr.right||b.bottom<cr.top||b.top>cr.bottom) : null;
   const ctrls=[...bar.querySelectorAll('button,a,[role="button"]')].map(c=>{const q=c.getBoundingClientRect();const t=document.elementFromPoint(Math.round(q.x+q.width/2),Math.round(q.y+q.height/2));return {el:c.tagName+'.'+String(c.className).slice(0,20), reachable: !!(t&&(c.contains(t)||t===c))}});
   return {bar:[Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)], topEl: top?top.tagName+'.'+String(top.className).slice(0,30):null, inside, overlapCard, ctrls, viewport:[innerWidth,innerHeight]};
 });
 await pg.screenshot({path:`/downloads/leo-bar-${tag}.png`});
 console.log(tag, JSON.stringify(r));
 await ctx.close();
}
await br.close();
