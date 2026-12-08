import {chromium} from 'playwright';
const base = 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL, password = process.env.QA_PASSWORD;
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, deviceScaleFactor: 2});
const pg = await ctx.newPage();
await pg.route('**/api/language-adventure/zh', async (route) => {
  const res = await route.fetch(); const body = await res.json();
  try { body.maps[0].lessons[0].items[0].text = '你好';
        body.maps[0].lessons[0].items[0].ar = 'أهلاً';
        body.maps[0].lessons[0].items[0].pinyin = 'nǐ hǎo'; } catch (e) {}
  await route.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify(body)});
});
async function toWriteStage() {
  await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded', timeout: 60000});
  await pg.waitForTimeout(4500);
  if (await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).count()) {
    await pg.locator('input').first().fill('بطل التجربة');
    await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
    await pg.waitForTimeout(500);
    await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first().click({timeout: 15000}).catch(() => {});
  }
  await pg.waitForSelector('.lesson-path button', {timeout: 40000}).catch(() => {});
  if (!(await pg.locator('.word-practice').count())) { await pg.locator('.lesson-path button').first().click({timeout: 20000}).catch(() => {}); }
  await pg.waitForSelector('.word-practice', {timeout: 30000}).catch(() => {});
  await pg.waitForTimeout(1000);
}
const track = async () => (await pg.locator('.alpha-word-track').first().innerText().catch(() => '')).replace(/\s+/g, '');
const status = async () => (await pg.locator('.word-challenge p[role=status]').first().textContent().catch(() => '') || '').trim();
await pg.goto(base + '/login', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(1500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(5000);
// A: wrong order
await toWriteStage();
const word = (await pg.locator('.word-presentation h2').first().textContent().catch(() => '') || '').trim();
const tiles = pg.locator('.alpha-tiles button');
const n = await tiles.count(); const labels = [];
for (let k = 0; k < n; k++) labels.push((await tiles.nth(k).textContent() || '').trim());
const second = Array.from(word)[1], first = Array.from(word)[0];
await tiles.nth(labels.indexOf(second)).click().catch(() => {});
await pg.waitForTimeout(400);
const trackWrong1 = await track();
await tiles.nth(labels.indexOf(first)).click().catch(() => {});
await pg.waitForTimeout(300);
const trackWrong2 = await track();
await pg.getByRole('button', {name: /تحقق من الكتابة/}).first().click().catch(() => {});
await pg.waitForTimeout(1200);
const stWrong = await status();
await pg.screenshot({path: '/tmp/shot/after-fix-wrong.png'});
// B: correct order on a fresh load
await toWriteStage();
const t2 = pg.locator('.alpha-tiles button');
const n2 = await t2.count(); const lab2 = [];
for (let k = 0; k < n2; k++) lab2.push((await t2.nth(k).textContent() || '').trim());
await t2.nth(lab2.indexOf(first)).click().catch(() => {});
await pg.waitForTimeout(350);
await t2.nth(lab2.indexOf(second)).click().catch(() => {});
await pg.waitForTimeout(300);
const trackRight = await track();
await pg.getByRole('button', {name: /تحقق من الكتابة/}).first().click().catch(() => {});
await pg.waitForTimeout(1500);
const stRight = await status();
await pg.screenshot({path: '/tmp/shot/after-fix-right.png'});
console.log('VERIFY=' + JSON.stringify({word, bank: labels, trackWrong1, trackWrong2, stWrong, trackRight, stRight}));
await br.close();
