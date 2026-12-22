import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome',args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
const p=await c.newPage();
await p.goto(process.argv[2],{waitUntil:'domcontentloaded'});
await p.waitForTimeout(6000);
const f=p.frames()[1]||p.mainFrame();
await f.locator('button:has-text("يلا نبدأ")').first().click({force:true}).catch(()=>{});
await p.waitForTimeout(4000);
if(await f.locator('#tw-next').count()){ await f.locator('#tw-next').click({force:true}); await p.waitForTimeout(1500); }
console.log('opts', await f.locator('.tw-opt').count(), JSON.stringify(await f.locator('.tw-opt').evaluateAll(els=>els.map(e=>e.getAttribute('data-opt')))));
if(await f.locator('.tw-opt').count()){ await f.locator('.tw-opt').first().click({force:true}); await p.waitForTimeout(1600); }
console.log('fb:', (await f.evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ').slice(-220));
console.log('next?', await f.locator('#tw-next').count());
await b.close();
