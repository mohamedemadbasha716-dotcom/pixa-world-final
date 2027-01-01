// Drive the lesson the way the walk does, and when it stops advancing, dump what is on screen.
import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const lesson=process.argv[2]||'g1u1l1';
const U=`${B}/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=${lesson}`;
const br=await chromium.launch();
const pg=await(await br.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('.tw-leo-bar',{timeout:60000});
await pg.waitForTimeout(1500);
const snap=()=>pg.evaluate(()=>({card:document.querySelector('[data-card]')?.getAttribute('data-card')||'',w:document.querySelector('.c4-word')?.textContent?.slice(0,20)||'',
 fin:!!document.querySelector('.finished'), path:!!document.querySelector('.lesson-path'), nbtn:document.querySelectorAll('button').length,
 text:(document.body.innerText||'').replace(/\s+/g,' ').slice(0,300)}));
let last='', same=0, stall=null;
for(let i=0;i<200;i++){
  const s=await snap();
  const k=s.card+'|'+s.w+'|'+s.fin+'|'+s.path;
  if(k===last){ same++; } else { same=0; last=k; }
  if(same>=12){ stall=s; break; }
  await pg.evaluate(()=>{const b=document.querySelector('#tw-snd');if(b)b.click()});
  await pg.waitForTimeout(600);
  const o=await pg.evaluate(()=>{const b=[...document.querySelectorAll('.c4-opt')].filter(e=>e.offsetParent)[0];if(b){b.click();return true}
    const c=document.querySelector('#tw-check');if(c&&!c.disabled){c.click();return true}
    const i=[...document.querySelectorAll('input')].filter(e=>e.offsetParent)[0];if(i&&!i.value){i.value=document.querySelector('.c4-word')?.textContent||'';i.dispatchEvent(new Event('input',{bubbles:true}));return true}
    return false});
  if(!o){
    // the say card: leave it by the app's own skip control, like a learner would
    try{ await pg.locator('#tw-skip').first().click({timeout:1500}); }catch{ await pg.waitForTimeout(250); }
  }
}
const dump=await pg.evaluate(()=>{
  const vis=e=>!!e&&e.offsetParent!==null;
  return {url:location.pathname+location.search,
    bodyClass:document.body.className,
    visibleText:(document.body.innerText||'').replace(/\n+/g,' | ').slice(0,600),
    cards:[...document.querySelectorAll('[data-card]')].map(e=>e.getAttribute('data-card')),
    buttons:[...document.querySelectorAll('button')].map(b=>({cls:(b.className||'').toString().slice(0,30),id:b.id,t:(b.textContent||'').trim().slice(0,24),al:b.getAttribute('aria-label'),vis:vis(b),d:b.disabled})),
    finished:!!document.querySelector('.finished'), finH:document.querySelector('.finished h1')?.textContent||'',
    main:document.querySelector('#main')?.innerHTML?.slice(0,800)||'',
    cardHtml:(document.querySelector('[data-card]')?.outerHTML||'').slice(0,1600),
    allButtons:[...document.querySelectorAll('button')].map(b=>({cls:(b.className||'').toString(),id:b.id,t:(b.textContent||'').trim().slice(0,30),attrs:[...b.attributes].map(a=>a.name+'='+a.value.slice(0,30)).join(' ').slice(0,160)})),
    cardAttrs:document.querySelector('[data-card]')?[...document.querySelector('[data-card]').attributes].map(a=>a.name+'='+a.value).join(' '):''};
});
await pg.screenshot({path:'/downloads/walk-stall-'+lesson+'.png'});
console.log(JSON.stringify({stall,dump},null,1));
await br.close();
