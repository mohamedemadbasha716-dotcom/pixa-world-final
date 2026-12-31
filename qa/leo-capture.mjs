import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const pg=await ctx.newPage();
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.c4',{timeout:120000}); await pg.waitForTimeout(3500);
const box=await pg.evaluate(()=>{const b=document.querySelector('.tw-leo-bar'); if(!b) return null; const r=b.getBoundingClientRect(); return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),text:b.textContent.trim().slice(0,60)};});
console.log('bar box:',JSON.stringify(box));
await pg.screenshot({path:'/downloads/leo-a-full.png'});
if(box){ await pg.screenshot({path:'/downloads/leo-a-bar.png', clip:{x:Math.max(0,box.x-8),y:Math.max(0,box.y-8),width:Math.min(1280,box.w+16),height:Math.min(720,box.h+16)}}); }
await pg.evaluate(()=>{ const b=document.querySelector('.tw-leo-bar button, .tw-leo-snd'); if(b) b.click(); });
await pg.waitForTimeout(1500);
await pg.screenshot({path:'/downloads/leo-b-full.png'});
const pressed=await pg.evaluate(()=>{const b=document.querySelector('.tw-leo-bar'); return {cls:b&&b.className, text:b&&b.textContent.trim().slice(0,60)};});
console.log('pressed:',JSON.stringify(pressed));
await br.close();
