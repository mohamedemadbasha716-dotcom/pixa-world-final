import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
await c.addInitScript(()=>localStorage.setItem('pixa_a2hs_installed','1'));
const p=await c.newPage();
p.on('pageerror',e=>console.log('PAGEERR', String(e).slice(0,150)));
await p.goto('http://localhost:3144/g3demo-k7m4rq2xw9vtsh5dn8cb3jlpy6eauf1',{waitUntil:'domcontentloaded'});
await p.waitForSelector('.u-pin');
await p.locator('.u-pin').nth(0).click({force:true});
await p.waitForTimeout(1500);
await p.getByText('يلا نبدأ').first().click({force:true});
await p.waitForTimeout(8000);
const fr=p.frames().find(f=>f.url().includes('/api/'));
console.log('frame url:', fr?fr.url():'none');
if(fr){ console.log('frame body:', (await fr.locator('body').innerText().catch(()=>'(x)')).slice(0,260).replace(/\n+/g,' | ')); }
await p.screenshot({path:'/downloads/door-test2.png'});
await b.close();
