import {chromium} from 'playwright';
const U='https://pixa-world-iae0utvck-mo10.vercel.app';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const p=await c.newPage();
await p.goto(U+'/g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(3500);
await p.locator('.u-pin').nth(3).click({force:true});
await p.waitForTimeout(6000);
const f=p.frames()[1]||p.mainFrame();
console.log('URL', f.url());
console.log(await f.evaluate(()=>{
  const all=[...document.querySelectorAll('*')];
  const cands=all.filter(e=>e.className && typeof e.className==='string' && /card|teach|stage|prompt/i.test(e.className)).slice(0,8);
  return cands.map(e=>e.tagName+'.'+e.className.slice(0,40)+' :: '+e.innerText.replace(/\n/g,' ').slice(0,60));
}));
console.log('buttons', await f.evaluate(()=>[...document.querySelectorAll('button')].map(e=>e.innerText.replace(/\n/g,' ').slice(0,16)+'|'+(e.disabled?'dis':'en'))));
await b.close();
