// Finish a short lesson by hand and read the end screen's numbers back, to prove the score is
// counted from the child's answers and not from finishing.
// BASE=... DEMO=... LESSON=g6u8l1 KEEP=10 WRONG=8 node qa/probe-score.mjs
import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const DEMO=process.env.DEMO;
const LESSON=process.env.LESSON||'g6u8l1';
const KEEP=Number(process.env.KEEP||10);
const WRONG=Number(process.env.WRONG||0);
const TAG=process.env.TAG||(WRONG?'wrong':'right');
const br=await chromium.launch();
const [VW,VH]=(process.env.SIZE||'1280x720').split('x').map(Number);
const ctx=await br.newContext({viewport:{width:VW,height:VH},reducedMotion:'reduce'});
const pg=await ctx.newPage();
await pg.route(/\/lesson\?/, async route=>{
  try{
    const res=await route.fetch(); const j=await res.json();
    const orders=(j.tasks||[]).filter(t=>t.type==='order'||t.type==='word-order');
    j.tasks=orders.slice(0,KEEP);
    console.log('KEPT '+j.tasks.length+' order cards of '+(orders.length)+' available');
    await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)});
  }catch(e){ await route.continue(); }
});
await pg.goto(`${BASE}/api/${DEMO}/play?practice=1&map=6&identity=1&lesson=${LESSON}`,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForTimeout(3500);
await pg.evaluate(()=>{const b=document.querySelector('#start')||[...document.querySelectorAll('button')].find(x=>/ابدأ المغامرة/.test(x.textContent||''));if(b)b.click();});
await pg.waitForTimeout(3500);
const place=async(wrong)=>{
  // after a wrong attempt the chips stay in the track; a child taps them back out before retrying
  // a child taps the placed words back out one at a time before retrying
  for(let n=0;n<20;n++){
    const left=await pg.evaluate(()=>{const t=document.querySelector('.tw-track .tw-w');if(!t)return 0;t.click();return document.querySelectorAll('.tw-track .tw-w').length;});
    await pg.waitForTimeout(120);
    if(!left) break;
  }
  await pg.waitForTimeout(300);
  return await pg.evaluate((bad)=>{
    const chips=[...document.querySelectorAll('.tw-bank .tw-w')];
    if(!chips.length) return {placed:0};
    const texts=chips.map(c=>c.textContent.trim());
    const k=texts.map(t=>t.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu,'').toLowerCase()).sort().join(' ');
    const want=(window.__answers||{})[k];
    let seq=want&&want.length===texts.length?want.slice():texts.slice();
    if(bad) seq=seq.slice().reverse();
    const left=texts.map((t,i)=>i); const order=[];
    for(const p of seq){ const at=left.findIndex(i=>texts[i].toLowerCase()===p.toLowerCase());
      if(at<0){order.length=0;break;} order.push(chips[left[at]]); left.splice(at,1); }
    order.forEach(c=>{try{c.click();}catch(e){}});
    return {placed:order.length};
  }, wrong);
};
const submit=async()=>{ await pg.waitForTimeout(250); try{ await pg.locator('#tw-ord').first().click({timeout:2500}); }catch(e){} await pg.waitForTimeout(1200); };
const key=async()=>await pg.evaluate(()=>{const w=document.querySelector('.tw-card .tw-word');const b=document.querySelector('.tw-bank');return (w?w.textContent:'')+'|'+(b?b.textContent:'').slice(0,60);});
const answers = await (async()=>{ const out={};
  const r=await fetch(`${BASE}/api/${DEMO}/lesson?id=${LESSON}&practice=1&map=6`); const j=await r.json();
  const k=a=>a.toLowerCase().replace(/[^\p{L}\p{N}' ]+/gu,' ').split(/\s+/).filter(Boolean).sort().join(' ');
  for(const t of (j.tasks||[])){ const a=t.answer||t.sentence; if(!a||!/\s/.test(a)) continue;
    out[k(a)]=a.replace(/[^\p{L}\p{N}' ]+/gu,' ').split(/\s+/).filter(Boolean); }
  return out; })();
await pg.evaluate(m=>{window.__answers=m;}, answers);
for(let i=0;i<KEEP+2;i++){
  const before=await key();
  if(/محطة مكتملة|أحسنت يا مستكشف/.test(await pg.evaluate(()=>document.body.innerText))) break;
  const wrong = i<WRONG;
  if(process.env.SKIP && i<Number(process.env.SKIP)){
    const skipped=await pg.evaluate(()=>{const b=document.querySelector('#tw-skip')||[...document.querySelectorAll('button')].find(x=>/تخطّي|تخطي|كمّل/.test(x.textContent||''));if(b&&b.getBoundingClientRect().width){b.click();return (b.id||b.textContent||'').trim().slice(0,12)}return null});
    console.log('SKIP'+i+' '+(skipped||'no skip control'));
    await pg.waitForTimeout(900); continue;
  }
  const p=await place(wrong);
  if(!p.placed){ console.log('no chips on card '+i+' - stopping'); break; }
  await submit();
  if(await key()===before){
    const st=await pg.evaluate(()=>({fb:(document.querySelector('.tw-fb')||{}).textContent?.trim().slice(0,60)||null,
      btns:[...document.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width>0).map(b=>(b.id||'')+':'+(b.textContent||'').trim().slice(0,14)),
      track:document.querySelectorAll('.tw-track .tw-w').length, bank:document.querySelectorAll('.tw-bank .tw-w').length}));
    console.log('STUCK'+i+' '+JSON.stringify(st));
    // clear the feedback with the card's own control, then answer it properly
    await pg.evaluate(()=>{const b=document.querySelector('#tw-reset')||[...document.querySelectorAll('button')].find(x=>/حاول|تاني|مسح|إعادة/.test(x.textContent||''));if(b)b.click();});
    await pg.waitForTimeout(500);
    await place(false); await submit();
  }
}
await pg.waitForTimeout(1500);
const text=await pg.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,400));
console.log('END '+JSON.stringify({tag:TAG,text}));
const fit=await pg.evaluate(()=>{const c=document.querySelector('.result');if(!c)return null;const r=c.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom),h:Math.round(r.height),viewH:innerHeight,viewW:innerWidth,fits:r.bottom<=innerHeight&&r.top>=0,docScroll:document.documentElement.scrollHeight};});
console.log('FIT '+JSON.stringify(fit));
await pg.screenshot({path:`/downloads/end-${TAG}-${VW}x${VH}.png`});
await br.close();
