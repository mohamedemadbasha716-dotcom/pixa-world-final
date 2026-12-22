import {chromium} from 'playwright';
const U='https://pixa-world-iae0utvck-mo10.vercel.app';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
const p=await c.newPage();
await p.goto(U+'/g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(3500);
await p.locator('.u-pin').nth(3).tap();
await p.waitForTimeout(6000);
const f=p.frames()[1]||p.mainFrame();
await f.locator('button:has-text("يلا نبدأ")').first().tap().catch(()=>{});
await p.waitForTimeout(6000);
await p.screenshot({path:'/downloads/touch-0.png'});
for(let i=1;i<=30;i++){
  await p.touchscreen.tap(195,534);
  await p.waitForTimeout(900);
  if(i%10===0){ await p.screenshot({path:`/downloads/touch-${i}.png`}); }
}
await b.close();
