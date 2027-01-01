import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f/play?practice=1&map=1&identity=1&lesson=g6u12l1`;
const SIZE=(process.argv[3]||'1280x720').split('x').map(Number);
const GLOSS=process.argv[2]||'إن المشكلة ماشية في سورة مسدودة ومفيش حد عارف يوصل لحل ليها لحد دلوقتي';
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:SIZE[0],height:SIZE[1]},reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});await pg.waitForTimeout(1200);
for(let i=0;i<40;i++){
  if(await pg.evaluate(()=>!!document.querySelector('#tw-mic'))) break;
  await pg.evaluate(()=>{const b=document.querySelector('#tw-snd');if(b)b.click()});
  await pg.waitForTimeout(350);
  await pg.evaluate(()=>{const i=[...document.querySelectorAll('input')].filter(e=>e.getBoundingClientRect().width>0)[0];if(i&&!i.value){i.value=document.querySelector('.c4-word')?.textContent||'';i.dispatchEvent(new Event('input',{bubbles:true}));const c=document.querySelector('#tw-check');if(c&&!c.disabled)c.click();}});
  await pg.waitForTimeout(350);
}
const d=await pg.evaluate((gloss)=>{
  const g=document.querySelector('.c4-gloss'); if(g){g.textContent=gloss;g.removeAttribute('data-c4base')}
  try{ if(typeof window.c4Fit==='function') window.c4Fit(); if(typeof window.c4FitText==='function') window.c4FitText(); }catch(e){}
  const s=document.querySelector('#tw-skip'); const n=document.querySelector('.tw-note'); const card=document.querySelector('.c4');
  const r=e=>e?e.getBoundingClientRect():null;
  const b=e=>{const x=r(e);return x?[Math.round(x.x),Math.round(x.y),Math.round(x.width),Math.round(x.height)]:null};
  const overlap=(a,c)=>{const A=r(a),C=r(c);if(!A||!C)return null;return !(A.bottom<=C.top||C.bottom<=A.top||A.right<=C.left||C.right<=A.left)};
  return {gloss:b(g), glossScroll:g?[g.scrollHeight,g.clientHeight]:null, skip:b(s), note:b(n), card:b(card),
    skipOverlapsNote:overlap(s,n), skipOverlapsCard:overlap(s,card), noteOverlapsCard:overlap(n,card)};
},GLOSS);
console.log(JSON.stringify(d,null,1));
await pg.screenshot({path:'/downloads/mic-card-longgloss-'+SIZE[0]+'x'+SIZE[1]+'.png'});
await br.close();
