import {chromium} from 'playwright';
const U='https://pixa-world-iae0utvck-mo10.vercel.app';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',
  args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto(U+'/g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(3500);
await p.locator('.u-pin').nth(3).click({force:true});
await p.waitForTimeout(6000);
await p.screenshot({path:'/downloads/g2u4-opener.png'});
const f=p.frames()[1]||p.mainFrame();
const start=f.locator('button:has-text("يلا نبدأ")').first();
if(await start.count()) await start.click({force:true});
await p.waitForTimeout(7000);
await p.screenshot({path:'/downloads/g2u4-card1.png'});
console.log('frames', p.frames().length, 'url', f.url().slice(-70));
await b.close();
