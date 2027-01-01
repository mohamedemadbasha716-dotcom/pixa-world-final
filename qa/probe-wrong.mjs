// Finish a short lesson with a known number of wrong first answers, to prove the end screen's number
// comes from the child's answers and not from finishing.
// BASE=... DEMO=... LESSON=g6u8l1 KEEP=10 WRONG=8 node qa/probe-wrong.mjs
import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const DEMO=process.env.DEMO;
const LESSON=process.env.LESSON||'g6u8l1';
const KEEP=Number(process.env.KEEP||10);
const WRONG=Number(process.env.WRONG||0);
const TAG=process.env.TAG||('wrong'+WRONG);
const [VW,VH]=(process.env.SIZE||'1280x720').split('x').map(Number);
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:VW,height:VH},reducedMotion:'reduce'});
const pg=await ctx.newPage();
await pg.route(/\/lesson\?/, async route=>{
  try{
    const res=await route.fetch(); const j=await res.json();
    const writes=(j.tasks||[]).filter(t=>t.type==='word-write');
    j.tasks=writes.slice(0,KEEP);
    console.log('KEPT '+j.tasks.length+' write cards of '+writes.length);
    await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)});
  }catch(e){ await route.continue(); }
});
await pg.goto(`${BASE}/api/${DEMO}/play?practice=1&map=6&identity=1&lesson=${LESSON}`,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForTimeout(3500);
await pg.evaluate(()=>{const b=document.querySelector('#start')||[...document.querySelectorAll('button')].find(x=>/ابدأ المغامرة/.test(x.textContent||''));if(b)b.click();});
await pg.waitForTimeout(3500);
const word=async()=>await pg.evaluate(()=>{const w=document.querySelector('.c4-word');return w?w.textContent.trim():'';});
const type=async(txt)=>{
  const box=pg.locator('.c4-field input:visible, .c4-field textarea:visible, .c4-field input, .c4-field textarea').first();
  try{ await box.fill('',{timeout:2500}); await pg.keyboard.type(txt,{delay:15}); }catch(e){
    await pg.evaluate(t=>{const i=[...document.querySelectorAll('input,textarea')].filter(e=>e.getBoundingClientRect().width>0)[0];
      if(!i)return; const s=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value');
      i.focus(); if(s)s.set.call(i,t); else i.value=t; i.dispatchEvent(new Event('input',{bubbles:true})); i.dispatchEvent(new Event('change',{bubbles:true}));},txt);
  }
  await pg.waitForTimeout(400);
  await pg.evaluate(()=>{const b=document.querySelector('#tw-check')||[...document.querySelectorAll('button')].find(x=>/تحقق/.test(x.textContent||''));if(b&&b.getBoundingClientRect().width)b.click();});
  await pg.waitForTimeout(1400);
};
const key=async()=>await pg.evaluate(()=>{const w=document.querySelector('.c4-word');return w?w.textContent.trim():document.body.innerText.slice(0,40);});
for(let i=0;i<KEEP+3;i++){
  if(/محطة مكتملة|أحسنت يا مستكشف/.test(await pg.evaluate(()=>document.body.innerText))) break;
  const w=await word();
  if(!w){ console.log('no write card at '+i+' - stopping'); break; }
  const before=await key();
  if(i<WRONG){ await type('zzzz'); console.log('WRONG'+i+' typed zzzz on "'+w+'"'); }
  await type(w);
  if(await key()===before){ await pg.waitForTimeout(600); await type(w); }
}
await pg.waitForTimeout(1500);
const text=await pg.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,400));
const fit=await pg.evaluate(()=>{const c=document.querySelector('.result');if(!c)return null;const r=c.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom),viewH:innerHeight,fits:r.bottom<=innerHeight&&r.top>=0};});
console.log('END '+JSON.stringify({tag:TAG,text}));
console.log('FIT '+JSON.stringify(fit));
await pg.screenshot({path:`/downloads/end-${TAG}-${VW}x${VH}.png`});
await br.close();
