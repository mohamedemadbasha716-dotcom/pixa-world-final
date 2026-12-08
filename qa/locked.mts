import {chromium} from 'playwright';
const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL || '', password = process.env.QA_PASSWORD || '';
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
await pg.goto(base + '/login', {waitUntil: 'domcontentloaded'});
await pg.waitForTimeout(2500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(7000);
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded'});
await pg.waitForFunction(() => /اختار بطل|اسم البطل|المستوى|قاعة|برج/.test(document.body.innerText), null, {timeout: 30000}).catch(() => {});
const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
if (await start.count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(400); await start.click(); await pg.waitForTimeout(6000);
}
const count = await pg.locator('.lesson-path button[data-locked="1"], .lesson-path button.is-locked').count();
console.log('locked_count=' + count);
if (count) {
  const before = pg.url();
  await pg.locator('.lesson-path button[data-locked="1"], .lesson-path button.is-locked').first().click({force: true, timeout: 10000}).catch((e) => console.log('click_err=' + e.message.slice(0, 80)));
  await pg.waitForTimeout(5000);
  const body = await pg.locator('body').innerText();
  console.log('url_after=' + pg.url());
  console.log('before=' + before);
  console.log('body=' + body.replace(/\n+/g, ' | ').slice(0, 300));
  await pg.screenshot({path: '/tmp/locked.png'});
}
await br.close();
