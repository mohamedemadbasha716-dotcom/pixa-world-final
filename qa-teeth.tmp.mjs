import {chromium} from 'playwright';
const U='https://pixa-world-iae0utvck-mo10.vercel.app';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,120)));
await p.goto(U+'/g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(4000);
await p.locator('.u-pin').nth(3).click({force:true});
await p.waitForTimeout(5000);
const f=()=>p.frames()[1]||p.mainFrame();
let t=await f().evaluate(()=>document.body.innerText).catch(()=>'');
console.log('opener:', t.replace(/\n+/g,' | ').slice(0,120));
for(let i=0;i<26;i++){
  const adv=f().locator('text=/^يلا/').first();
  if(!(await adv.count())) break;
  await adv.click({force:true}).catch(()=>{});
  await p.waitForTimeout(900);
  t=await f().evaluate(()=>document.body.innerText).catch(()=>'');
  if(/teeth/i.test(t)){ console.log('FOUND at click',i+1,':',t.replace(/\n+/g,' | ').slice(0,220)); await p.screenshot({path:'/downloads/teeth-card.png'}); break; }
  if(i===25) console.log('not found; last:', t.replace(/\n+/g,' | ').slice(0,200));
}
await b.close();
