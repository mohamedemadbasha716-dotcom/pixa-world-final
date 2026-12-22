import {chromium} from 'playwright';
const U='https://pixa-world-iae0utvck-mo10.vercel.app';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto(U+'/g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(3500);
await p.locator('.u-pin').nth(3).click({force:true});
await p.waitForTimeout(5000);
const f=p.frames()[1]||p.mainFrame();
const txt=()=>f.evaluate(()=>document.body.innerText).catch(()=>'');
let last='';
for(let i=0;i<60;i++){
  const t=await txt(); last=t;
  if(/teeth/i.test(t)){ console.log('FOUND at step',i,':',t.replace(/\n+/g,' | ').slice(0,260)); await p.screenshot({path:'/downloads/teeth-card.png'}); break; }
  const clicked=await f.evaluate(()=>{
    const els=[...document.querySelectorAll('button')].filter(e=>!e.disabled);
    const pri=[e=>/يلا نبدأ/.test(e.innerText), e=>/^يلا/.test(e.innerText.trim()), e=>e.innerText.trim()==='→', e=>/تلميح|هنتعلم/.test(e.innerText)];
    for(const f1 of pri){ const h=els.find(f1); if(h){ h.click(); return h.innerText.slice(0,12);} }
    return '';
  });
  if(i%6===0) console.log(i, clicked||'none', t.replace(/\n+/g,' | ').slice(0,90));
  await p.waitForTimeout(1200);
}
console.log('last:', last.replace(/\n+/g,' | ').slice(0,220));
await b.close();
