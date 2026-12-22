import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
await c.addInitScript(()=>localStorage.setItem('pixa_a2hs_installed','1'));
const p=await c.newPage();
await p.goto('http://localhost:3144/g3demo-k7m4rq2xw9vtsh5dn8cb3jlpy6eauf1',{waitUntil:'domcontentloaded'});
await p.waitForSelector('.u-pin');
await p.locator('.u-pin').nth(0).click({force:true});
await p.waitForTimeout(1500);
const start=p.getByText('يلا نبدأ').first();
if (await start.count()) { await start.click({force:true}); console.log('clicked start'); }
await p.waitForTimeout(5000);
const fr=p.frames().find(f=>f.url().includes('/api/'));
console.log('frame', fr? fr.url().slice(0,80):'none');
if(fr){ const t=await fr.locator('body').innerText().catch(()=>'(unreadable)'); console.log('card text:', t.slice(0,220).replace(/\n+/g,' | ')); }
console.log('cookies', (await c.cookies()).map(x=>x.name).join(','));
await p.screenshot({path:'/downloads/door-test-390.png'});
await b.close();
