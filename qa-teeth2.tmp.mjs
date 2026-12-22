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
const clickYa=async()=>{ const r=await f.evaluate(()=>{
   const els=[...document.querySelectorAll('button')];
   const hit=els.filter(e=>/يلا/.test(e.innerText));
   if(hit.length){ hit[hit.length-1].click(); return true; }
   const arrow=els.filter(e=>e.innerText.trim()==='→');
   if(arrow.length){ arrow[0].click(); return true; }
   return false; }); return r; };
await clickYa(); await p.waitForTimeout(2500);
let last='';
for(let i=0;i<48;i++){
  const t=await txt(); last=t;
  if(/teeth/i.test(t)){ console.log('FOUND click',i,':',t.replace(/\n+/g,' | ').slice(0,240)); await p.screenshot({path:'/downloads/teeth-card.png'}); break; }
  const ok=await clickYa(); if(!ok){ console.log('no advance at',i,':',t.replace(/\n+/g,' | ').slice(0,200)); break; }
  await p.waitForTimeout(1100);
}
console.log('last card:', last.replace(/\n+/g,' | ').slice(0,200));
await b.close();
