import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
await c.addInitScript(()=>localStorage.setItem('pixa_a2hs_installed','1'));
const p=await c.newPage();
const P='https://pixa-world-cn7r47a11-mo10.vercel.app';
for (const [tag,slug] of [['g1','u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e'],['g2','g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6'],['g3','g3demo-k7m4rq2xw9vtsh5dn8cb3jlpy6eauf1']]){
  await p.goto(P+'/'+slug,{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(2500);
  const sheet=await p.evaluate(()=>document.body.innerText.includes('ثبّت بيكسا وورلد على جهازك'));
  await p.locator('.u-pin').nth(0).click({force:true});
  await p.waitForTimeout(4500);
  const fr=p.frames().find(f=>f.url().includes('/api/'));
  let card='(none)';
  if(fr){ try{ card=(await fr.locator('body').innerText()).slice(0,120).replace(/\n+/g,' | ');}catch{ card='(unreadable)';} }
  console.log(tag,'installSheet:',sheet,'| frame:',fr?fr.url().slice(0,70):'none','| card:',card);
  await p.screenshot({path:`/downloads/preview-${tag}.png`});
}
await b.close();
