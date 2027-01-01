import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f/play?practice=1&map=1&identity=1&lesson=g6u12l1`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});await pg.waitForTimeout(1500);
for(let i=0;i<50;i++){
  const s=await pg.evaluate(()=>{const c=document.querySelector('.c4-chip');const w=document.querySelector('.c4-word');return {chip:c?c.textContent.trim():'', word:w?w.textContent.trim().slice(0,40):''}});
  if(s.chip.includes('الجملة')&&s.word.split(' ').length>3){ console.log(JSON.stringify({found:s})); await pg.screenshot({path:'/downloads/write-label-sentence.png'}); break; }
  await pg.evaluate(()=>{const b=document.querySelector('#tw-snd');if(b)b.click()});
  await pg.waitForTimeout(400);
  await pg.evaluate(()=>{const i=[...document.querySelectorAll('input')].filter(e=>e.getBoundingClientRect().width>0)[0];if(i&&!i.value){i.value=document.querySelector('.c4-word')?.textContent||'';i.dispatchEvent(new Event('input',{bubbles:true}));const c=document.querySelector('#tw-check');if(c&&!c.disabled)c.click();}
    const s=document.querySelector('#tw-skip');if(s&&s.getBoundingClientRect().width>0)s.click();});
  await pg.waitForTimeout(400);
}
await br.close();
