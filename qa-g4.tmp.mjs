import {chromium} from 'playwright';
const U='https://pixa-world-qcs37trfr-mo10.vercel.app/g4demo-rpe915vtm0az9h0h73sfm0p4ra1mvxos';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto(U,{waitUntil:'domcontentloaded'}); await p.waitForTimeout(4000);
const pins=p.locator('.u-pin'); const n=await pins.count();
console.log('pins',n,'locked',await p.locator('.u-pin.u-lock').count());
console.log('labels', (await pins.evaluateAll(els=>els.map(e=>e.getAttribute('aria-label')))).slice(0,3));
// pin 2 (locked) must do nothing
await pins.nth(1).click({force:true}); await p.waitForTimeout(2500);
console.log('after locked tap, frame count', p.frames().length);
await p.screenshot({path:'/downloads/g4-map.png'});
// pin 1 must open unit 1
await pins.first().click({force:true}); await p.waitForTimeout(6000);
const t=await p.evaluate(()=>document.body.innerText).catch(()=> '');
console.log('after pin1:', t.replace(/\n+/g,' | ').slice(0,180));
const s=p.getByText('يلا نبدأ',{exact:false}).first();
if(await s.count()){ await s.click({force:true}).catch(()=>{}); await p.waitForTimeout(4500); }
const f=p.frames()[1]||p.mainFrame();
try{ console.log('card:', (await f.evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ').slice(0,240)); }catch(e){}
await p.screenshot({path:'/downloads/g4-card.png'});
await b.close();
