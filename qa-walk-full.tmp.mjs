import {chromium} from 'playwright';
import fs from 'fs';
const U=process.argv[2];
const L=JSON.parse(fs.readFileSync('/tmp/l.json','utf8'));
const tasks=L.tasks;
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,120)));
await p.goto(U,{waitUntil:'domcontentloaded'});
await p.waitForTimeout(6000);
const f=p.frames()[1]||p.mainFrame();
await f.locator('button:has-text("يلا نبدأ")').first().click({force:true}).catch(()=>{});
await p.waitForTimeout(5000);
let idx=0, guard=0, lastType='';
while(guard++<420){
  if(guard%15===0) console.log('progress guard',guard,'idx',idx);
  const state=await f.evaluate(()=>({
    next: !!document.querySelector('#tw-next'),
    input: !!document.querySelector('#tw-in'),
    mic: !!document.querySelector('#tw-mic'),
    opts: document.querySelectorAll('.tw-opt').length,
    answers: document.querySelectorAll('.answer[data-value]').length,
    nextBtn: !!document.querySelector('#next'),
    dialog: !!document.querySelector('#dialog[open]'),
    legacyInput: !!document.querySelector('#answer'),
    tiles: document.querySelectorAll('[data-w]').length,
    ord: !!document.querySelector('#tw-ord'),
    done: !!document.querySelector('.result, .tw-done, [data-complete]'),
    txt: (document.body.innerText||'').replace(/\n+/g,' | ').slice(0,140)
  }));
  if(state.done){ console.log('COMPLETE at guard',guard); break; }
  if(state.dialog){ await f.locator('#close-dialog').click({force:true}).catch(()=>{}); await p.waitForTimeout(300); continue; }
  if(state.next||state.nextBtn){ await f.locator('#tw-next, #next').first().click({force:true}).catch(()=>{}); idx++; await p.waitForTimeout(260); continue; }
  const t=tasks[Math.min(idx,tasks.length-1)];
  if(state.input){
    const val=String(t.text||'');
    await f.locator('#tw-in').fill(val).catch(()=>{});
    await f.locator('#tw-check').click({force:true}).catch(()=>{});
    await p.waitForTimeout(420); continue;
  }
  if(state.mic){
    await f.locator('#tw-mic').click({force:true}).catch(()=>{});
    await p.waitForTimeout(900);
    const skip=f.locator('button:has-text("كمّل")');
    if(await skip.count()) await skip.first().click({force:true}).catch(()=>{});
    await p.waitForTimeout(420); continue;
  }
  if(state.answers){
    const ans=String(t.answer||t.text||'');
    const b2=f.locator('.answer[data-value="'+ans.replace(/"/g,'\\"')+'"]');
    if(await b2.count()) await b2.first().click({force:true}).catch(()=>{});
    else await f.locator('.answer[data-value]').first().click({force:true}).catch(()=>{});
    await p.waitForTimeout(500); continue;
  }
  if(state.opts){
    const ans=String(t.answer||t.text||'');
    const btn=f.locator('.tw-opt[data-opt="'+ans.replace(/"/g,'\\"')+'"]');
    if(await btn.count()) await btn.first().click({force:true}).catch(()=>{});
    else await f.locator('.tw-opt').first().click({force:true}).catch(()=>{});
    await p.waitForTimeout(420); continue;
  }
  if(state.tiles||state.ord){
    const words=(t.words||[]).map(String);
    const ans=String(t.answer||t.text||'').split(/\s+/).map(w=>w.replace(/[.,!?]+$/,''));
    const used=new Set();
    for(const w of ans){
      let k=words.findIndex((x,i)=>!used.has(i)&&x.replace(/[.,!?]+$/,'')===w);
      if(k<0) k=words.findIndex((x,i)=>!used.has(i));
      if(k<0) break;
      used.add(k);
      await f.locator('[data-w="'+k+'"]').click({force:true}).catch(()=>{});
      await p.waitForTimeout(120);
    }
    await f.locator('#tw-ord').click({force:true}).catch(()=>{});
    await p.waitForTimeout(600); continue;
  }
  if(lastType!=='unknown'){ console.log('STUCK at idx',idx,'guard',guard,'::',state.txt); }
  lastType='unknown';
  await p.waitForTimeout(600);
}
await p.screenshot({path:'/downloads/walk-end.png'});
const txt=await f.evaluate(()=>document.body.innerText).catch(()=>'');
console.log('END idx',idx,'::',txt.replace(/\n+/g,' | ').slice(0,400));
await b.close();
