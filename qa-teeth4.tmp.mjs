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
const start=f.locator('button:has-text("يلا نبدأ")').first();
if(await start.count()){ await start.click({force:true}); console.log('started'); }
await p.waitForTimeout(3500);
let last='';
for(let i=0;i<40;i++){
  const t=await txt(); last=t;
  if(/teeth/i.test(t)){ console.log('FOUND at',i,':',t.replace(/\n+/g,' | ').slice(0,260)); await p.screenshot({path:'/downloads/teeth-card.png'}); break; }
  const ya=f.locator('button:has-text("يلا")');
  const n=await ya.count();
  if(n){ await ya.nth(n-1).click({force:true}).catch(()=>{}); }
  else if(i%5===0) console.log('no ya button at',i, t.replace(/\n+/g,' | ').slice(0,80));
  await p.waitForTimeout(1300);
  if(i%5===0) console.log(i, t.replace(/\n+/g,' | ').slice(0,90));
}
console.log('last:', last.replace(/\n+/g,' | ').slice(0,200));
await b.close();
