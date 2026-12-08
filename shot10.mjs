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
await pg.goto(base + '/login', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(2000);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(6000);
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(5000);
if (await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(500);
  await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first().click({timeout: 15000}).catch(() => {});
}
await pg.waitForSelector('.lesson-path button', {timeout: 40000}).catch(() => {});
if (!(await pg.locator('.word-practice').count())) { await pg.locator('.lesson-path button').first().click({timeout: 20000}).catch(() => {}); }
await pg.waitForSelector('.word-practice', {timeout: 30000}).catch(() => {});
await pg.waitForTimeout(1200);
const word = (await pg.locator('.word-presentation h2').first().textContent().catch(() => '') || '').trim();
// tap the SECOND character first (wrong order), then read the track
const tiles = pg.locator('.alpha-tiles button');
const n = await tiles.count();
const labels = [];
for (let k = 0; k < n; k++) labels.push((await tiles.nth(k).textContent() || '').trim());
const wrongIdx = labels.findIndex(l => l === Array.from(word)[1]);
await tiles.nth(wrongIdx).click().catch(() => {});
await pg.waitForTimeout(500);
const track = (await pg.locator('.alpha-word-track').first().innerText().catch(() => '')).replace(/\s+/g, '');
// fill the rest in wrong order too (tap in reverse of the target)
for (let k = 0; k < n; k++) {
  const l = (await tiles.nth(k).textContent() || '').trim();
  if (l === Array.from(word)[0]) { await tiles.nth(k).click().catch(() => {}); break; }
}
await pg.waitForTimeout(400);
const track2 = (await pg.locator('.alpha-word-track').first().innerText().catch(() => '')).replace(/\s+/g, '');
await pg.getByRole('button', {name: /تحقق من الكتابة/}).first().click().catch(() => {});
await pg.waitForTimeout(1500);
const status = (await pg.locator('.word-challenge p[role=status]').first().textContent().catch(() => '') || '').trim();
const cls = await pg.locator('.word-challenge p[role=status]').first().getAttribute('class').catch(() => '');
console.log('REPRO=' + JSON.stringify({word, bank: labels, tappedFirst: labels[wrongIdx], trackAfterOneTap: track, trackAfterBoth: track2, status, cls}));
await pg.screenshot({path: '/tmp/shot/repro-wrong.png'});
await br.close();
