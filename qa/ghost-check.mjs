import {chromium} from 'playwright';
const BASE='https://pixa-world-git-feature-guide-layer-mo10.vercel.app';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const dump=pg=>pg.evaluate(()=>{
  const boy=document.querySelector('.c4-boy');const imgs=[...boy.querySelectorAll('img')];
  return {n:imgs.length,imgs:imgs.map(i=>({cls:i.className,src:i.getAttribute('src').split('/').pop(),op:getComputedStyle(i).opacity,
    rect:(()=>{const r=i.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]})()})),
    anims:document.getAnimations().filter(a=>a.playState==='running').length,
    rm:matchMedia('(prefers-reduced-motion: reduce)').matches};
});
for (const [w,h] of [[1280,720],[390,844]]) {
  for (const mode of ['reduce','no-preference']) {
    const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:mode,deviceScaleFactor:1});
    const pg=await ctx.newPage();
    await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:90000});
    await pg.waitForSelector('.c4-boy img',{timeout:90000});
    await pg.waitForTimeout(2500);
    const a=await dump(pg);
    await pg.screenshot({path:`/downloads/ghost-${w}x${h}-${mode}-a.png`});
    await pg.waitForTimeout(1200);
    const b=await dump(pg);
    await pg.screenshot({path:`/downloads/ghost-${w}x${h}-${mode}-b.png`});
    console.log(`${w}x${h} ${mode}`, JSON.stringify(a));
    console.log(`   later:`, JSON.stringify(b.imgs.map(i=>i.op)), 'running anims', b.anims);
    await ctx.close();
  }
}
await br.close();
