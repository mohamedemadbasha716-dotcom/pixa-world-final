// Put one card up and let its sound play to the end, watching the media element: does the card ask
// for audio, does the file load, and does anything pause it before it finishes.
// BASE=... DEMO=... LESSON=g6u10l1 CARD=learn:3:teach node qa/probe-audio.mjs
import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const DEMO=process.env.DEMO;
const LESSON=process.env.LESSON||'g6u10l1';
const CARD=process.env.CARD;
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const pg=await ctx.newPage();
const events=[];
await pg.addInitScript(() => {
  window.__audio = [];
  const P = HTMLMediaElement.prototype;
  const wrap = (name) => { const f = P[name]; P[name] = function(...a){ try{ window.__audio.push({ev:name, src:String(this.src||'').split('/').pop(), t:Math.round(performance.now()), ct:Math.round((this.currentTime||0)*100)/100, d:Math.round((this.duration||0)*100)/100}); window.__els = window.__els || []; if(!window.__els.includes(this)) window.__els.push(this); }catch(e){} return f.apply(this,a); }; };
  ['play','pause'].forEach(wrap);
  window.addEventListener('ended', e => { if(e.target && e.target.tagName==='AUDIO') window.__audio.push({ev:'ended', src:String(e.target.src||'').split('/').pop(), t:Math.round(performance.now()), ct:Math.round((e.target.currentTime||0)*100)/100, d:Math.round((e.target.duration||0)*100)/100}); }, true);
});
await pg.route(/\/lesson\?/, async route=>{
  try{ const res=await route.fetch(); const j=await res.json();
    const one=(j.tasks||[]).filter(t=>t.id===CARD);
    if(one.length){ j.tasks=one; console.log('ONLY-CARD '+CARD); }
    await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)});
  }catch(e){ await route.continue(); }
});
await pg.goto(`${BASE}/api/${DEMO}/play?practice=1&map=6&identity=1&lesson=${LESSON}`,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForTimeout(3000);
await pg.evaluate(()=>{const b=document.querySelector('#start')||[...document.querySelectorAll('button')].find(x=>/ابدأ المغامرة/.test(x.textContent||''));if(b&&b.getBoundingClientRect().width)b.click();});
await pg.waitForTimeout(3500);
const head=await pg.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,120));
// press the card's own speaker, the way a child does
const pressed=await pg.evaluate(()=>{const b=document.querySelector('#tw-snd, .tw-snd, [data-say], .tw-leo-bar-snd');if(b&&b.getBoundingClientRect().width){b.click();return (b.id||b.className||'').slice(0,20)}return null;});
console.log('CARD-TEXT '+JSON.stringify(head));
console.log('PRESSED '+JSON.stringify(pressed));
await pg.waitForTimeout(9000);
const snap=async(tag)=>{ const st=await pg.evaluate(()=>(window.__els||[]).map(e=>({src:String(e.src||'').split('/').pop(),paused:e.paused,ct:Math.round(e.currentTime*100)/100,d:Math.round((e.duration||0)*100)/100,ended:e.ended,ready:e.readyState})));
  console.log(tag+' '+JSON.stringify(st)); };
await snap('AFTER-9S');
await pg.waitForTimeout(6000);
await snap('AFTER-15S');
console.log('EVENTS '+JSON.stringify(await pg.evaluate(()=>window.__audio||[])));
await br.close();
