import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos/play?practice=1&map=1&identity=1&lesson=g4u7l1`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('#main',{timeout:60000});await pg.waitForTimeout(1200);
const key=()=>pg.evaluate(()=>({c:document.querySelector('[data-card]')?.getAttribute('data-card')||'',t:(document.querySelector('.tw-word')?.textContent||document.querySelector('.c4-word')?.textContent||'').slice(0,24),fin:!!document.querySelector('.finished')}));
let last='',same=0;
for(let i=0;i<140;i++){
  const k=await key(); const s=JSON.stringify(k);
  same = s===last?same+1:0; last=s;
  if(same>=8){ const d=await pg.evaluate(()=>({text:(document.body.innerText||'').replace(/\s+/g,' ').slice(0,400),
    btns:[...document.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width>0).map(b=>({id:b.id,cls:(b.className||'').toString().slice(0,24),t:(b.textContent||'').trim().slice(0,24)})),
    card:document.querySelector('[data-card]')?.outerHTML.slice(0,600)||''}));
    console.log('STALL at '+i+' '+JSON.stringify(d,null,1)); await pg.screenshot({path:'/downloads/g4-stall.png'}); break; }
  await pg.evaluate(()=>{const o=[...document.querySelectorAll('.c4-opt,.tw-opt')].filter(e=>e.getBoundingClientRect().width>0)[0];if(o){o.click();return}
    const i=[...document.querySelectorAll('input')].filter(e=>e.getBoundingClientRect().width>0)[0];
    if(i&&!i.value){i.value=document.querySelector('.c4-word')?.textContent||document.querySelector('.tw-word')?.textContent||'';i.dispatchEvent(new Event('input',{bubbles:true}));const c=document.querySelector('#tw-check');if(c&&!c.disabled)c.click();return}
    const n=document.querySelector('#tw-next');if(n&&!n.disabled){n.click();return}
    const s=document.querySelector('#tw-snd');if(s){s.click();return}});
  await pg.waitForTimeout(500);
  await pg.evaluate(()=>{const s=document.querySelector('#tw-skip');if(s&&s.getBoundingClientRect().width>0)s.click()});
  await pg.waitForTimeout(400);
  if(await pg.evaluate(()=>!!document.querySelector('.finished'))){console.log('finished at '+i);break}
}
await br.close();
