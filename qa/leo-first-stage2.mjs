import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const pg=await ctx.newPage();
const audio=[]; const failed=[];
pg.on('request',r=>{const u=r.url(); if(/\.(mp3|wav)(\?|$)/.test(u)) audio.push(u.replace(BASE,''));});
pg.on('response',r=>{const u=r.url(); if(/\.(mp3|wav)(\?|$)/.test(u)&&r.status()>=400) failed.push(r.status()+' '+u.replace(BASE,''));});
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.c4',{timeout:120000}); await pg.waitForTimeout(3000);
const before=audio.length;
// press Leo's line
const bar=await pg.$('.tw-leo-bar');
if(bar){ const btn=await bar.$('button, .tw-leo-snd'); if(btn) await btn.click(); }
await pg.waitForTimeout(2500);
// press the card's speaker
const snd=await pg.$('#tw-snd'); if(snd) await snd.click();
await pg.waitForTimeout(2500);
await pg.screenshot({path:'/downloads/leo-stage1-pressed.png'});
const state=await pg.evaluate(()=>({audioEls:[...document.querySelectorAll('audio')].map(a=>({src:a.src.split('/').slice(-1)[0],paused:a.paused,err:a.error&&a.error.code}))}));
console.log(JSON.stringify({audioRequests:audio, failed, before, after:audio.length, state}));
await br.close();
