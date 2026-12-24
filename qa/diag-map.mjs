import {chromium} from 'playwright';
const b=await chromium.launch();
for (const [w,h,tag] of [[1280,800,'desk'],[390,844,'phone']]) {
  const c=await b.newContext({viewport:{width:w,height:h},isMobile:tag==='phone',hasTouch:tag==='phone'});
  const p=await c.newPage();
  await p.goto('http://127.0.0.1:3114/language-adventure',{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(9000);
  const controls=await p.evaluate(()=>[...document.querySelectorAll('button,a,[role=button]')].filter(e=>e.offsetParent).map(e=>(e.textContent||'').trim()).filter(Boolean).slice(0,25));
  const body=(await p.locator('body').innerText()).replace(/\n+/g,' | ').slice(0,400);
  console.log(tag,'URL',p.url());
  console.log(tag,'CONTROLS',JSON.stringify(controls));
  console.log(tag,'BODY',body);
  await p.screenshot({path:'/downloads/diag-'+tag+'.png',fullPage:false});
  await c.close();
}
await b.close();
