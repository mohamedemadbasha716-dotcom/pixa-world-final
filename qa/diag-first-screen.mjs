import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
const plays=[];pg.on('console',m=>{});await pg.addInitScript(()=>{window.__p=[];const p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){const s=this;const r=p.apply(this,arguments);const rec={src:(s.currentSrc||s.src||'').split('/').pop()};window.__p.push(rec);if(r&&r.then)r.then(()=>rec.ok=true,()=>rec.ok=false);return r}});
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});
await pg.waitForTimeout(3000);
await pg.screenshot({path:'/downloads/first-screen-1280x720.png'});
const s=await pg.evaluate(()=>{const bar=document.querySelector('.tw-leo-bar');const b=document.querySelector('#tw-leo-bar-snd');
 const r=b?b.getBoundingClientRect():null;const cs=b?getComputedStyle(b):null;
 return {barClass:bar?bar.className:'', barText:(bar?bar.innerText:'').replace(/\s+/g,' ').slice(0,120), btnVisible:!!r&&r.width>0,
  btnBox:r?[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]:null, btnLabel:b?b.getAttribute('aria-label'):null,
  btnText:(b?b.textContent:'').trim(), btnColor:cs?cs.color:'', plays:window.__p};});
console.log(JSON.stringify(s,null,1));
await br.close();
