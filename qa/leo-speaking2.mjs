import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const pg=await ctx.newPage();
const req=[]; pg.on('request',r=>{const u=r.url(); if(/\.(mp3|wav)(\?|$)/.test(u)) req.push(u.replace(BASE,''));});
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.tw-leo-bar',{timeout:120000});
const t0=Date.now();
const samples=[];
for(const [i,delay] of [[1,60],[2,240],[3,900],[4,2200]]){
  await pg.waitForTimeout(delay);
  const st=await pg.evaluate(()=>({on:document.querySelector('.tw-leo-bar')?.classList.contains('on')}));
  samples.push({i,ms:Date.now()-t0,on:st.on});
  await pg.screenshot({path:`/downloads/leo-speak-${i}.png`});
}
console.log(JSON.stringify({samples,req}));
await br.close();
