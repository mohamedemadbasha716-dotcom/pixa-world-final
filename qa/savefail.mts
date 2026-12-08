import {chromium} from 'playwright';
const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL || '', password = process.env.QA_PASSWORD || '';
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
let attempts = 0;
await pg.route('**/api/adventure/attempt', (route) => { attempts++; return route.fulfill({status: 500, contentType: 'application/json', body: JSON.stringify({error: 'forced'})}); });
await pg.goto(base + '/login', {waitUntil: 'domcontentloaded'}); await pg.waitForTimeout(2500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(7000);
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded'});
await pg.waitForFunction(() => /اختار بطل|اسم البطل|المستوى|قاعة/.test(document.body.innerText), null, {timeout: 30000}).catch(() => {});
const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
if (await start.count()) { await pg.locator('input').first().fill('بطل التجربة'); await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {}); await pg.waitForTimeout(400); await start.click(); await pg.waitForTimeout(6000); }
await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click({timeout: 25000}).catch(() => {});
await pg.waitForTimeout(5000);
const st = pg.getByRole('button', {name: /ابدأ المهمة/}).first();
if (await st.count()) { await st.click({timeout: 8000}).catch(() => {}); await pg.waitForTimeout(4000); }
const before = await pg.locator('body').innerText();
const opts = pg.locator('.answers button');
if (await opts.count()) { await opts.first().click().catch(() => {}); await pg.waitForTimeout(5000); }
const after = await pg.locator('body').innerText();
const says = /تعذّر|لم يتأكد|مش متحفظ|متحفظ|حاول|تاني/.test(after.replace(before, ''));
console.log('attempt_calls=' + attempts);
console.log('changed=' + (after !== before));
console.log('says_something=' + says);
console.log('delta=' + after.slice(0, 300).replace(/\n+/g, ' | '));
await pg.screenshot({path: '/tmp/savefail.png'});
await br.close();
