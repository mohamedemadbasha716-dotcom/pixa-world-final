import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
for (const args of [['--autoplay-policy=no-user-gesture-required'], []]) {
  const br=await chromium.launch({args});
  const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
  const pg=await ctx.newPage();
  await pg.addInitScript(()=>{
    window.__play=[]; const p=HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play=function(){ const self=this; const r=p.apply(this,arguments);
      if(r&&r.then) r.then(()=>window.__play.push('ok:'+self.src.split('/').pop()),()=>window.__play.push('blocked:'+self.src.split('/').pop()));
      return r; };
  });
  await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
  await pg.waitForSelector('.tw-leo-bar',{timeout:120000});
  await pg.waitForTimeout(2500);
  const res=await pg.evaluate(()=>({plays:window.__play, on:document.querySelector('.tw-leo-bar')?.classList.contains('on')}));
  console.log(JSON.stringify({args:args.length?'autoplay-allowed':'default', res}));
  await br.close();
}
