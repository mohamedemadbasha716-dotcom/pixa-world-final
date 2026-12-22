import {chromium} from 'playwright';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto(URL+'/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(3500);
await p.locator('.u-pin').first().click({force:true});
await p.waitForTimeout(6000);
const start=p.getByText('يلا نبدأ',{exact:false}).first();
if(await start.count()){ await start.click({force:true}).catch(()=>{}); console.log('clicked start'); }
await p.waitForTimeout(5000);
console.log('cookies:', (await c.cookies()).map(x=>x.name).join(','));
const f=p.frames()[1] || p.mainFrame();
try{ console.log('frame text:', (await f.evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ').slice(0,400)); }catch(e){ console.log('frame err',e.message.slice(0,80)); }
await p.screenshot({path:'/downloads/door-card.png'});
await b.close();
