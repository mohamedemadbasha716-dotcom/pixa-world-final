import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f/play?practice=1&map=1&identity=1&lesson=g6u12l1`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});await pg.waitForTimeout(1200);
for(let i=0;i<40;i++){
  const has=await pg.evaluate(()=>!!document.querySelector('#tw-mic'));
  if(has) break;
  await pg.evaluate(()=>{const b=document.querySelector('#tw-snd');if(b)b.click()});
  await pg.waitForTimeout(400);
  await pg.evaluate(()=>{const i=[...document.querySelectorAll('input')].filter(e=>e.getBoundingClientRect().width>0)[0];if(i&&!i.value){i.value=document.querySelector('.c4-word')?.textContent||'';i.dispatchEvent(new Event('input',{bubbles:true}));const c=document.querySelector('#tw-check');if(c&&!c.disabled)c.click();}});
  await pg.waitForTimeout(400);
}
const d=await pg.evaluate(()=>{
  const g=document.querySelector('.c4-gloss'); const s=document.querySelector('#tw-skip'); const card=document.querySelector('.c4');
  const box=e=>e?[Math.round(e.getBoundingClientRect().x),Math.round(e.getBoundingClientRect().y),Math.round(e.getBoundingClientRect().width),Math.round(e.getBoundingClientRect().height)]:null;
  return {gloss:g?{text:g.textContent.trim().slice(0,60),box:box(g),scrollH:g.scrollHeight,clientH:g.clientHeight,overflow:getComputedStyle(g).overflow,ws:getComputedStyle(g).whiteSpace}:null,
    skip:s?{box:box(s),text:(s.textContent||'').trim().slice(0,30)}:null, card:box(card),
    extra:[...document.querySelectorAll('.c4-extra,.tw-note')].map(e=>({cls:(e.className||'').toString().slice(0,20),box:box(e),t:(e.textContent||'').trim().slice(0,40)}))};
});
console.log(JSON.stringify(d,null,1));
await pg.screenshot({path:'/downloads/mic-card-1280x720.png'});
await br.close();
