import {chromium} from 'playwright';
const U='https://pixa-world-iae0utvck-mo10.vercel.app';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',
  args:['--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,permissions:['microphone']});
const p=await c.newPage();
await p.goto(U+'/g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(3500);
await p.locator('.u-pin').nth(3).click({force:true});
await p.waitForTimeout(5000);
const f=p.frames()[1]||p.mainFrame();
const txt=()=>f.evaluate(()=>document.body.innerText).catch(()=>'');
const start=f.locator('button:has-text("يلا نبدأ")').first();
if(await start.count()) await start.click({force:true});
await p.waitForTimeout(4000);
console.log('t0:', (await txt()).replace(/\n+/g,' | ').slice(0,140));
for(let i=0;i<14;i++){
  const t=await txt();
  if(/teeth/i.test(t)){ console.log('FOUND',i,':',t.replace(/\n+/g,' | ').slice(0,240)); await p.screenshot({path:'/downloads/teeth-card.png'}); break; }
  const ya=f.locator('button:has-text("يلا")'); const n=await ya.count();
  if(n) await ya.nth(n-1).click({force:true}).catch(()=>{});
  await p.waitForTimeout(1500);
  console.log(i, (await txt()).replace(/\n+/g,' | ').slice(0,110));
}
await b.close();
