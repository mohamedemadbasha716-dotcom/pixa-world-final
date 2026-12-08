import {chromium} from 'playwright';
const base = 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL, password = process.env.QA_PASSWORD;
const LONG = '我每天早上都喜欢学习中文和写字';
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, deviceScaleFactor: 2});
const pg = await ctx.newPage();
await pg.route('**/api/language-adventure/zh', async (route) => {
  const res = await route.fetch();
  const body = await res.json();
  try { body.maps[0].lessons[0].items[0].text = LONG;
        body.maps[0].lessons[0].items[0].ar = 'أنا بحب أتعلم الصيني والكتابة كل صباح';
        body.maps[0].lessons[0].items[0].pinyin = 'wǒ měi tiān zǎo shang dōu xǐ huan xué xí zhōng wén hé xiě zì'; } catch (e) {}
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
const tile = pg.locator('.alpha-tiles button').first();
if (await tile.count()) { await tile.click().catch(() => {}); await pg.waitForTimeout(600); }
await pg.evaluate(`(() => { const p = document.querySelector('.lesson-panel'); if (p) p.scrollTop = 0; })()`);
await pg.waitForTimeout(300);
const m = await pg.evaluate(`(() => {
  const p = document.querySelector('.lesson-panel');
  const sub = Array.from(document.querySelectorAll('.word-challenge button')).find(b => b.textContent.includes('تحقق'));
  const tiles = document.querySelector('.alpha-tiles');
  const rows = tiles ? new Set(Array.from(tiles.querySelectorAll('button')).map(b => Math.round(b.getBoundingClientRect().top))).size : 0;
  const card = document.querySelector('.word-presentation');
  const r = sub ? sub.getBoundingClientRect() : null;
  return {scrollH: p ? Math.round(p.scrollHeight) : 0, clientH: p ? Math.round(p.clientHeight) : 0,
    scrolls: p ? p.scrollHeight > p.clientHeight + 2 : null, tileRows: rows,
    cardH: card ? Math.round(card.getBoundingClientRect().height) : 0,
    submitVisible: r ? (r.top > 0 && r.bottom <= window.innerHeight) : null,
    imageHidden: card ? getComputedStyle(card.querySelector('.word-visual')).display : 'n/a'};
})()`);
console.log('PROD=' + JSON.stringify(m));
await pg.screenshot({path: '/tmp/shot/prod-after.png'});
await br.close();
