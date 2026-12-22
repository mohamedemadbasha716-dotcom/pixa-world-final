import {chromium} from 'playwright';
const URL=process.argv[2];
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
p.on('pageerror',e=>console.log('PAGEERR:', String(e).slice(0,200)));
await p.goto(URL+'/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(4000);
console.log('pins:', await p.locator('.u-pin').count());
await p.locator('.u-pin').first().click({force:true});
await p.waitForTimeout(7000);
console.log('cookies:', (await c.cookies()).map(x=>x.name).join(',') || 'none');
const frames=p.frames();
console.log('frames:', frames.length);
for (const f of frames){
  try{ const t=(await f.evaluate(()=>document.body?document.body.innerText:'')).replace(/\n+/g,' | '); if(t) console.log('FRAME', f.url().slice(-60), '::', t.slice(0,300)); }catch(e){}
}
console.log('page:', (await p.evaluate(()=>document.body.innerText)).slice(0,200).replace(/\n+/g,' | '));
await p.screenshot({path:'/downloads/door-check.png'});
await b.close();
