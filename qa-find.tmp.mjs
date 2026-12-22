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
console.log(JSON.stringify(await f.evaluate(()=>{
  const out=[];
  for(const e of document.querySelectorAll('*')){
    const r=e.getBoundingClientRect();
    if(r.width>200 && r.height>30 && r.height<120 && r.top>440 && r.top<640){
      out.push([e.tagName, Math.round(r.top), Math.round(r.height), (e.className||'').toString().slice(0,26), (e.innerText||'').replace(/\n/g,' ').slice(0,18)]);
    }
  }
  return out.slice(0,10);
})));
await b.close();
