import {chromium} from 'playwright';
const b=await chromium.launch();
for (const lang of ['chinese','japanese','russian']) {
  const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const p=await c.newPage();
  await p.goto('http://127.0.0.1:3114/language-adventure/'+lang,{waitUntil:'domcontentloaded'});
  for (const t of [3,8,12]) {
    await p.waitForTimeout(t===3?3000:5000);
    const body=(await p.locator('body').innerText()).replace(/\n+/g,' | ').slice(0,140);
    const ctrls=await p.evaluate(()=>[...document.querySelectorAll('button,a')].filter(e=>e.offsetParent).map(e=>(e.textContent||'').trim()).filter(Boolean).slice(0,8));
    console.log(lang, t+'s', p.url().replace('http://127.0.0.1:3114',''), '|', body, '| controls', JSON.stringify(ctrls));
  }
  await p.screenshot({path:'/downloads/diag-'+lang+'.png'});
  await c.close();
}
await b.close();
