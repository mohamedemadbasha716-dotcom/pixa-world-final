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
const verifies = [];
pg.on('response', r => { if (/\/api\/language-adventure\/(progress|verify|answer|attempt)/.test(r.url())) verifies.push(r.status() + ' ' + r.url().replace(base, '')); });
await pg.goto(base + '/login', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(1500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(5000);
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
const word = (await pg.locator('.word-presentation h2').first().textContent() || '').trim();
const tiles = pg.locator('.alpha-tiles button'); const n = await tiles.count(); const labels = [];
for (let k = 0; k < n; k++) labels.push((await tiles.nth(k).textContent() || '').trim());
for (const ch of Array.from(word)) { await tiles.nth(labels.indexOf(ch)).click().catch(() => {}); await pg.waitForTimeout(300); }
const before = await pg.evaluate(`(() => { const w = document.querySelector('.word-practice'); return w ? w.getAttribute('data-word-stage') + '|' + w.getAttribute('data-word-phase') : 'gone'; })()`);
await pg.getByRole('button', {name: /تحقق من الكتابة/}).first().click().catch(() => {});
const snaps = [];
for (let t = 0; t < 8; t++) {
  await pg.waitForTimeout(1000);
  const s = await pg.evaluate(`(() => { const w = document.querySelector('.word-practice'); const p = document.querySelector('.word-challenge p[role=status]'); return (w ? w.getAttribute('data-word-stage') + '|' + w.getAttribute('data-word-phase') : 'gone') + ' :: ' + (p ? p.textContent + '/' + p.className : 'nostatus'); })()`);
  snaps.push(s);
}
await pg.screenshot({path: '/tmp/shot/fix-pass.png'});
console.log('PASS=' + JSON.stringify({word, before, snaps, net: verifies.slice(-6)}));
await br.close();
