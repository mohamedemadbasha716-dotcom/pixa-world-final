import {chromium} from 'playwright';


const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded'});
await pg.waitForFunction(() => /اختار بطل|اسم البطل|المستوى|قاعة|برج/.test(document.body.innerText), null, {timeout: 25000}).catch(() => {});
const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
if (await start.count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(400); await start.click(); await pg.waitForTimeout(6000);
}
await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click({timeout: 25000});
await pg.waitForTimeout(5000);
const info = await pg.evaluate(`(() => {
  const nav = document.querySelector('.stage-controls');
  const label = nav ? nav.querySelector('label') : null;
  return {nav: nav ? nav.outerHTML.slice(0, 700) : null, label: label ? label.innerHTML.slice(0, 400) : null};
})()`);
console.log(JSON.stringify(info));
await br.close();
