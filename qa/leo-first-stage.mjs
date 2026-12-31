import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const PLAY=BASE+'/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1';
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const pg=await ctx.newPage();
const audio=[]; const logs=[];
pg.on('request',r=>{const u=r.url(); if(/\.(mp3|wav)(\?|$)/.test(u)) audio.push(u.replace(BASE,''));});
pg.on('console',m=>logs.push(m.type()+':'+m.text().slice(0,140)));
await pg.goto(PLAY,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForSelector('.c4',{timeout:120000});
await pg.waitForTimeout(6000);
await pg.screenshot({path:'/downloads/leo-stage1.png'});
const info=await pg.evaluate(()=>({
  card:document.querySelector('.c4')?.getAttribute('data-card'),
  text:document.querySelector('.c4-word')?.textContent,
  gloss:document.querySelector('.c4-gloss')?.textContent,
  caption:document.querySelector('.tw-leo-bar')?.textContent?.trim().slice(0,80),
  hasLeoBar:!!document.querySelector('.tw-leo-bar'),
  audioEls:[...document.querySelectorAll('audio')].map(a=>({src:a.src.split('/').pop(),paused:a.paused}))
}));
console.log(JSON.stringify({info,audio:[...new Set(audio)],logs:logs.slice(0,6)}));
await br.close();
