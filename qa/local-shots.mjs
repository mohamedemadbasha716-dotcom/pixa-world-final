import {chromium} from 'playwright';
const PLAY='http://127.0.0.1:3112/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
for (const [w,h,tag] of [[1280,720,'1280x720'],[390,844,'390x844']]) {
  const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',deviceScaleFactor:1});
  const pg=await ctx.newPage();
  await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:90000});
  await pg.waitForSelector('.c4',{timeout:90000});
  await pg.waitForTimeout(3500);
  const d=await pg.evaluate(()=>{
    const c=document.querySelector('.c4').getBoundingClientRect();
    const im=document.querySelector('.c4-boy img');
    const r=im?im.getBoundingClientRect():null;
    return {card:[Math.round(c.x),Math.round(c.y),Math.round(c.width),Math.round(c.height)],
      img:r?[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]:null,
      src:im?im.getAttribute('src'):null, kids:document.querySelectorAll('.c4').length};
  });
  await pg.screenshot({path:`/downloads/local-${tag}.png`});
  console.log(tag, JSON.stringify(d));
  await ctx.close();
}
await br.close();
