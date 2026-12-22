import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto('http://localhost:3144/api/g3demo-k7m4rq2xw9vtsh5dn8cb3jlpy6eauf1/play?practice=1&map=1&identity=1&lesson=g3u1l1',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(6000);
console.log('cookies:', (await c.cookies()).map(x=>x.name).join(','));
console.log('body:', (await p.evaluate(()=>document.body.innerText)).slice(0,240).replace(/\n+/g,' | '));
await b.close();
