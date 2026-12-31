import {chromium} from 'playwright';
const BASE='https://pixa-world-git-feature-guide-layer-mo10.vercel.app';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const sample=pg=>pg.evaluate(()=>{
  const imgs=[...document.querySelectorAll('.c4-boy img')];
  return imgs.map(i=>+(+getComputedStyle(i).opacity).toFixed(2));
});
for (const [w,h] of [[1280,720],[390,844]]) {
  for (const mode of ['no-preference','reduce']) {
    const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:mode,deviceScaleFactor:1});
    const pg=await ctx.newPage();
    await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:90000});
    await pg.waitForSelector('.c4-boy img',{timeout:90000});
    await pg.waitForTimeout(1500);
    const rows=[];let bad=0;
    for (let i=0;i<14;i++) {
      const s=await sample(pg);
      const above=s.filter(v=>v>0).length;
      if (above!==1) bad++;
      rows.push(`${String(i).padStart(2)}: [${s.join(', ')}] above=${above}`);
      await pg.waitForTimeout(260);
    }
    console.log(`--- ${w}x${h} ${mode}`); rows.forEach(r=>console.log('   '+r)); console.log('   instants with more than one frame above zero:',bad);
    // mid-wave capture
    if (mode==='no-preference') {
      await pg.waitForFunction(()=>{const i=document.querySelectorAll('.c4-boy img')[2];return i&&+getComputedStyle(i).opacity>0.5},null,{timeout:10000}).catch(()=>{});
      const st=await sample(pg);
      await pg.screenshot({path:`/downloads/midwave-${w}x${h}.png`});
      console.log('   mid-wave opacities', JSON.stringify(st));
    }
    await pg.screenshot({path:`/downloads/excl-${w}x${h}-${mode}.png`});
    await ctx.close();
  }
}
await br.close();
