import {chromium} from 'playwright';
const b=await chromium.launch();
const c=await b.newContext();
const p=await c.newPage();
await p.goto('http://127.0.0.1:3114/english-entry',{waitUntil:'domcontentloaded'});
for (const t of [3,6,9,12]) {
  await p.waitForTimeout(3000);
  const body=(await p.locator('body').innerText()).replace(/\n+/g,' | ').slice(0,120);
  console.log(t+'s', p.url(), '|', body);
}
await b.close();
