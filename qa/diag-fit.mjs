import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/g5demo-p9x2wq7rt4ns6hv1dk8cm3jbae5yfgzu/play?practice=1&map=1&identity=1&lesson=g5u3l1`;
const SENT=process.argv[2]||'The frog leaped into the pond and we watched safely.';
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.c4',{timeout:60000});await pg.waitForTimeout(1500);
const res=await pg.evaluate(async (sent)=>{
  const wait=()=>new Promise(r=>requestAnimationFrame(()=>r()));
  const card=document.querySelector('.c4'); const w=card&&card.querySelector('.c4-word');
  if(!w) return {err:'no word element'};
  const before={text:w.textContent.trim(), font:Math.round(parseFloat(getComputedStyle(w).fontSize)),
    cardH:Math.round(card.getBoundingClientRect().height), scrollH:card.scrollHeight, clientH:card.clientHeight,
    overflow:card.scrollHeight>card.clientHeight+1};
  w.textContent=sent; w.removeAttribute('data-c4base');
  await wait(); await wait();
  const raw={font:Math.round(parseFloat(getComputedStyle(w).fontSize)), scrollH:card.scrollHeight, clientH:card.clientHeight,
    overflow:card.scrollHeight>card.clientHeight+1, wordBottom:Math.round(w.getBoundingClientRect().bottom)};
  const hasFn=typeof window.c4FitText==='function';
  if(hasFn){ if(typeof window.c4Fit==='function') window.c4Fit(); window.c4FitText(); }
  await wait(); await wait();
  const after={font:Math.round(parseFloat(getComputedStyle(w).fontSize)), scrollH:card.scrollHeight, clientH:card.clientHeight,
    overflow:card.scrollHeight>card.clientHeight+1, clamp:w.classList.contains('c4-clamp'),
    wordBottom:Math.round(w.getBoundingClientRect().bottom), cardBottom:Math.round(card.getBoundingClientRect().bottom), viewH:innerHeight};
  return {before,raw,hasFn,after};
},SENT);
console.log(JSON.stringify(res,null,1));
await pg.screenshot({path:'/downloads/writefit-live-1280x720.png'});
await br.close();
