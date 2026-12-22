import {chromium} from 'playwright';
import fs from 'fs';
const U=process.argv[2];
const T=JSON.parse(fs.readFileSync('/tmp/l.json','utf8')).tasks;
const byGloss=new Map(); for(const t of T){ const g=String(t.gloss||t.ar||'').trim(); if(g&&!byGloss.has(g)) byGloss.set(g,t); }
const byText=new Map(); for(const t of T){ byText.set(String(t.text||'').trim().toLowerCase(), t); }
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto(U,{waitUntil:'domcontentloaded'});
await p.waitForTimeout(6000);
const f=p.frames()[1]||p.mainFrame();
await f.locator('button:has-text("يلا نبدأ")').first().click({force:true,timeout:1500}).catch(()=>{});
await p.waitForTimeout(4000);
const card=async()=>f.evaluate(()=>{
  const g=s=>{const e=document.querySelector(s);return e?e.innerText.trim():''};
  return {next:!!document.querySelector('#tw-next'), nextLegacy:!!document.querySelector('#next'),
    write:!!document.querySelector('#tw-in'), mic:!!document.querySelector('#tw-mic'),
    opts:[...document.querySelectorAll('.tw-opt')].map(e=>e.getAttribute('data-opt')),
    ans:[...document.querySelectorAll('.answer[data-value]')].map(e=>e.getAttribute('data-value')),
    tiles:[...document.querySelectorAll('[data-w]')].map(e=>[e.getAttribute('data-w'),e.innerText.trim()]),
    ord:!!document.querySelector('#tw-ord'),
    word:g('.tw-word')||g('.wc-word'), gloss:g('.tw-ar')||g('.wc-gloss')||g('.tw-gloss'),
    dialog:!!document.querySelector('#dialog[open]'),
    done:!!document.querySelector('.result')};
});
let steps=0, stuck=0, last='';
for(;steps<600;steps++){
  if(steps%10===0) console.log('step',steps);
  const s=await card();
  if(s.done){ console.log('COMPLETE after',steps,'steps'); break; }
  const key=JSON.stringify([s.write,s.mic,s.opts.length,s.tiles.length,s.word,s.gloss]);
  if(key===last) stuck++; else { stuck=0; last=key; }
  if(stuck>8){ console.log('STUCK', steps, key, s.dialog?'dialog':''); break; }
  const t=byGloss.get(s.gloss) || byText.get(String(s.word).toLowerCase()) || null;
  if(s.dialog){ await f.locator('#close-dialog').click({force:true,timeout:1500}).catch(()=>{}); await p.waitForTimeout(250); continue; }
  if(s.next||s.nextLegacy){ await f.locator('#tw-next, #next').first().click({force:true,timeout:1500}).catch(()=>{}); await p.waitForTimeout(240); continue; }
  if(s.write){ const ans=t?String(t.text):''; await f.locator('#tw-in').fill(ans).catch(()=>{}); await p.waitForTimeout(120); await f.locator('#tw-check').click({force:true,timeout:1500}).catch(()=>{}); await p.waitForTimeout(700); continue; }
  if(s.mic){ await f.locator('#tw-mic').click({force:true,timeout:1500}).catch(()=>{}); await p.waitForTimeout(800); const sk=f.locator('button:has-text("تخطّي"), button:has-text("كمّل")'); if(await sk.count()) await sk.first().click({force:true,timeout:1500}).catch(()=>{}); await p.waitForTimeout(600); continue; }
  if(s.opts.length){ const a=t?String(t.answer||t.text):''; const btn=f.locator('.tw-opt[data-opt="'+a.replace(/"/g,'\\"')+'"]'); if(await btn.count()) await btn.first().click({force:true,timeout:1500}); else await f.locator('.tw-opt').first().click({force:true,timeout:1500}); await p.waitForTimeout(600); continue; }
  if(s.ans.length){ const a=t?String(t.answer||t.text):''; const btn=f.locator('.answer[data-value="'+a.replace(/"/g,'\\"')+'"]'); if(await btn.count()) await btn.first().click({force:true,timeout:1500}); else await f.locator('.answer[data-value]').first().click({force:true,timeout:1500}); await p.waitForTimeout(600); continue; }
  if(s.tiles.length||s.ord){
    const words=s.tiles.map(([i,w])=>[i,w]);
    const want=t?String(t.answer||t.text):'';
    const seq=want.split(/\s+/).map(w=>w.replace(/[.,!?]+$/,''));
    const used=new Set();
    for(const w of seq){ let k=words.findIndex(([i,x])=>!used.has(i)&&x.replace(/[.,!?]+$/,'')===w); if(k<0) k=words.findIndex(([i])=>!used.has(i)); if(k<0)break; used.add(words[k][0]); await f.locator('[data-w="'+words[k][0]+'"]').click({force:true,timeout:1500}).catch(()=>{}); await p.waitForTimeout(110); }
    await f.locator('#tw-ord').click({force:true,timeout:1500}).catch(()=>{}); await p.waitForTimeout(700); continue;
  }
  await p.waitForTimeout(400);
}
await p.screenshot({path:'/downloads/walk-end.png'});
console.log('END steps',steps,'::',(await f.evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ').slice(0,300));
await b.close();
