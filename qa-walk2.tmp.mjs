import {chromium} from 'playwright';
const U='https://pixa-world-iae0utvck-mo10.vercel.app';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto(U+'/g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(3500);
await p.locator('.u-pin').nth(3).click({force:true});
await p.waitForTimeout(6000);
const f=p.frames()[1]||p.mainFrame();
await f.locator('button:has-text("يلا نبدأ")').first().click({force:true}).catch(()=>{});
await p.waitForTimeout(6000);
for(let i=1;i<=34;i++){
  await p.mouse.click(195,534);
  await p.waitForTimeout(1100);
  const t=await f.locator('body').innerText().catch(()=>'');
  const cnt=(t.match(/\d+\s*\/\s*\d+/)||['?'])[0];
  if(i%4===0) console.log(i,cnt,t.replace(/\n+/g,' | ').slice(0,120));
  if(/teeth/i.test(t)){ console.log('FOUND',i,t.replace(/\n+/g,' | ').slice(0,240)); await p.screenshot({path:'/downloads/teeth-card.png'}); break; }
}
await p.screenshot({path:'/downloads/g2u4-walk.png'});
await b.close();
