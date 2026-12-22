import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome'});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
await c.addInitScript(()=>localStorage.setItem('pixa_a2hs_installed','1'));
const p=await c.newPage();
await p.goto('http://localhost:3144/login',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(1200);
const i=p.locator('input');
await i.nth(0).fill('qa-curriculum@mailinator.com');
await i.nth(1).fill('QaCurriculum!2026x');
await p.locator('button[type=submit], button:has-text("تسجيل دخول")').last().click();
await p.waitForTimeout(5000);
console.log('after login url', p.url());
const maps=[['g1','u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e',1],['g2','g2demo-sy80ssgc2unou3uguk312mwwf20tfbvxm6',2],['g3','g3demo-k7m4rq2xw9vtsh5dn8cb3jlpy6eauf1',3]];
for (const [tag,slug] of maps){
  await p.goto('http://localhost:3144/'+slug,{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(2500);
  const pins=await p.locator('.u-pin').count();
  await p.locator('.u-pin').nth(0).click({force:true});
  await p.waitForTimeout(4000);
  const frame=p.frames().find(f=>f.url().includes('/api/'));
  let card='(no frame)';
  if(frame){ try{ card=(await frame.locator('body').innerText()).slice(0,140).replace(/\n+/g,' | '); }catch(e){ card='(frame unreadable)'; } }
  console.log(tag,'pins',pins,'| frame', frame?frame.url().slice(0,90):'none','| card:',card);
  await p.screenshot({path:`/downloads/proof-${tag}-390.png`});
}
await b.close();
