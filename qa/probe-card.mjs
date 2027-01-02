// Put one card up on its own and answer it by hand: card fault or walker fault.
// BASE=... DEMO=... LESSON=g6u8l1 STAGE=176 node qa/probe-card.mjs
import {chromium} from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:3112';
const DEMO=process.env.DEMO;
const LESSON=process.env.LESSON||'g6u8l1';
const STAGE=process.env.STAGE||'176';
const br=await chromium.launch();
const ctx=await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const pg=await ctx.newPage();
pg.on('console', m=>{ const t=m.text(); if(t.startsWith('PLAYSRC ')||t.startsWith('PLAYERR ')) console.log(t.slice(0,700)); });
pg.on('request', r=>{ const u=r.url(); if(/\.mp3/.test(u)) console.log('MP3 '+u.replace(BASE,'')); });
await pg.addInitScript(()=>{
  const pl=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){
    try{ console.log('PLAYSRC '+String(this.src||'')+' :: '+String((new Error()).stack||'').split('\n').slice(1,4).join(' | ')); }catch(e){}
    const r=pl.apply(this,arguments);
    try{ r.catch(e=>console.log('PLAYERR '+String(this.src||'')+' '+e.name+' '+e.message)); }catch(e){}
    return r;
  };
});
await pg.route(/\/lesson\?/, async route=>{
  try{
    const res=await route.fetch(); const j=await res.json();
    const i=(j.tasks||[]).findIndex(t=>t.id===process.env.CARD);
    if(i>=0 && process.env.ONLY==='1'){ j.tasks=[j.tasks[i]]; console.log('ONLY '+process.env.CARD+' - lesson cut to 1 card, so finishing it lands on the closing screen'); }
    else if(i>0){ const [t]=j.tasks.splice(i,1); j.tasks.unshift(t); console.log('MOVED '+process.env.CARD+' from '+i+' to 0 of '+j.tasks.length); }
    await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)});
  }catch(e){ await route.continue(); }
});
const answers = await (async () => {
  const out = {};
  try {
    const r = await fetch(`${BASE}/api/${DEMO}/lesson?id=${LESSON}&practice=1&map=6`);
    const j = await r.json();
    const key = a => a.trim().split(/\s+/).map(w => w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '').toLowerCase()).filter(Boolean).sort().join(' ');
    for (const t of (j.tasks || [])) {
      const a = t.answer || t.sentence;
      if (!a || !/\s/.test(a)) continue;
      out[key(a)] = a.trim().split(/\s+/).map(w => w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '')).filter(Boolean);
    }
  } catch (e) {}
  return out;
})();
const dump=async(tag)=>{
  const d=await pg.evaluate(()=>({
    printed:(document.querySelector('.tw-card .tw-word')||{}).textContent?.trim().slice(0,170)||null,
    chips:[...document.querySelectorAll('.tw-bank .tw-w')].map(e=>e.textContent.trim()),
    fb:(document.querySelector('.tw-fb')||{}).textContent?.trim().slice(0,90)||null,
    btns:[...document.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width>0).map(b=>(b.id||b.className||'')+':'+(b.textContent||'').trim().slice(0,16)),
    stage:window.__stage||null,
    head:document.body.innerText.replace(/\s+/g,' ').slice(0,140)}));
  console.log(tag+' '+JSON.stringify(d)); return d;
};
await pg.addInitScript(()=>{window.__stage=null;window.addEventListener('message',e=>{const d=e&&e.data;if(d&&d.type==='pixa-stage'&&typeof d.index==='number'&&typeof d.total==='number'){window.__stage={index:d.index,total:d.total};}});});
await pg.goto(`${BASE}/api/${DEMO}/play?practice=1&map=${process.env.MAP||6}&identity=1&lesson=${LESSON}`,{waitUntil:'domcontentloaded',timeout:120000});
await pg.waitForTimeout(4000);
const started=await pg.evaluate(()=>{const b=document.querySelector('#start')||[...document.querySelectorAll('button')].find(x=>/ابدأ المغامرة/.test(x.textContent||''));if(b){b.click();return true}return false});
console.log('START '+started);
await pg.waitForTimeout(4500);
const before=await dump('BEFORE');
if(before.chips.length){
  const placed=await pg.evaluate((want)=>{
    const chips=[...document.querySelectorAll('.tw-bank .tw-w')];
    const texts=chips.map(c=>c.textContent.trim());
    let seq=String(want||'').trim().split(/\s+/).filter(Boolean);
    if(!seq.length){ const k=texts.map(t=>t.toLowerCase()).sort().join(' '); seq=(window.__answers||{})[k]||[]; }
    const order=[]; const left=texts.map((t,i)=>i);
    if(seq.length===texts.length){
      for(const p of seq){ const at=left.findIndex(i=>texts[i].toLowerCase()===p.toLowerCase());
        if(at<0){order.length=0;break;} order.push(chips[left[at]]); left.splice(at,1); }
    }
    const how=order.length?'hand-order':'no-order-given';
    order.forEach(c=>{try{c.click();}catch(e){}});
    return {how,seq:seq.length,order:order.map(c=>c.textContent.trim())};
  }, (await pg.evaluate(m=>{window.__answers=m},answers), process.env.ORDER||''));
  console.log('PLACED '+JSON.stringify(placed));
  await pg.waitForTimeout(500);
  await dump('AFTER-PLACE');
  for(const sel of ['#tw-ord','#tw-check']){
    const has=await pg.evaluate(s=>{const b=document.querySelector(s);return !!b&&b.getBoundingClientRect().width>0;},sel);
    console.log('SUBMIT '+sel+' present='+has);
    if(has){ try{ await pg.locator(sel).first().click({timeout:3000}); }catch(e){ console.log('SUBMIT click failed '+sel); } await pg.waitForTimeout(1600); }
  }
  const after=await dump('AFTER-SUBMIT');
  const moved=JSON.stringify(after.printed)!==JSON.stringify(before.printed)||JSON.stringify(after.chips)!==JSON.stringify(before.chips);
  console.log('VERDICT '+(moved?'CARD MOVED ON':'CARD DID NOT MOVE')+' fb='+JSON.stringify(after.fb));
  await pg.screenshot({path:`/downloads/probe-card-${STAGE}.png`});
  if(process.env.ONLY==='1'){ await pg.waitForTimeout(2500); console.log('CLOSING '+JSON.stringify(await pg.evaluate(()=>({stage:window.__stage,text:document.body.innerText.replace(/\s+/g,' ').slice(0,220)})))); await pg.screenshot({path:'/downloads/closing-'+LESSON+'-1280x720.png'}); }
}
await br.close();
