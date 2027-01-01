import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=g1u1l1`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.addInitScript(()=>{window.__plays=[];const p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){const s=this;window.__plays.push({src:(s.currentSrc||s.src||'').split('/').pop()});return p.apply(this,arguments)}});
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});await pg.waitForTimeout(1500);
for(let i=0;i<60;i++){
  const stop=await pg.evaluate(()=>{const g=(document.querySelector('.c4-gloss')?.textContent||'').trim();return !!document.querySelector('.c4-opt')&&g==='مع السلامة'});
  if(stop) break;
  await pg.evaluate(()=>{const b=[...document.querySelectorAll('.c4-opt')].filter(e=>e.getBoundingClientRect().width>0);if(b.length){const g=(document.querySelector('.c4-gloss')?.textContent||'').trim();const k=v=>String(v||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');const pl=(window.__plays||[]).slice().reverse().map(p=>k(String(p.src||'').replace(/\.\w+$/,'')));const m=new Map(b.map(o=>[k(o.getAttribute('data-opt')||o.textContent),o]));const said=pl.find(x=>m.has(x));if(said)m.get(said).click();}});
  await pg.evaluate(()=>{const b=document.querySelector('#tw-snd');if(b)b.click()});await pg.waitForTimeout(500);
  await pg.evaluate(()=>{const i=[...document.querySelectorAll('input')].filter(e=>e.getBoundingClientRect().width>0)[0];if(i&&!i.value){i.value=document.querySelector('.c4-word')?.textContent||'';i.dispatchEvent(new Event('input',{bubbles:true}));const c=document.querySelector('#tw-check');if(c&&!c.disabled)c.click();}});
  await pg.waitForTimeout(700);
}
const d=await pg.evaluate(()=>({
 opts:[...document.querySelectorAll('.c4-opt')].map(o=>({opt:o.getAttribute('data-opt'),t:(o.textContent||'').trim(),attrs:[...o.attributes].map(a=>a.name).join(',')})),
 gloss:(document.querySelector('.c4-gloss')?.textContent||'').trim(),
 plays:(window.__plays||[]).map(p=>p.src),
 hasLeoWordTake: typeof window.leoWordTake,
 leoLine: (()=>{try{const o=document.querySelector('.c4-opt');const t=window.leoWordTake?window.leoWordTake((o.textContent||'').trim()):null;return t?t.text:'null'}catch(e){return 'err:'+e.message}})(),
 cardAttrs:document.querySelector('[data-card]')?[...document.querySelector('[data-card]').attributes].map(a=>a.name+'='+a.value).join(' '):''
}));
console.log(JSON.stringify(d,null,1));
await br.close();
