import {chromium} from 'playwright';
const base = 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL, password = process.env.QA_PASSWORD;
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, deviceScaleFactor: 2});
const pg = await ctx.newPage();
const net = [];
pg.on('response', r => { const u = r.url(); if (u.includes('/api/')) net.push(r.status() + ' ' + u.replace(base, '')); });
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
await pg.waitForTimeout(1200);
const word = (await pg.locator('.word-presentation h2').first().textContent() || '').trim();
const stage = await pg.evaluate(`(() => { const w = document.querySelector('.word-practice'); return w ? w.getAttribute('data-word-stage') + '|' + w.getAttribute('data-word-phase') : 'gone'; })()`);
const tiles = pg.locator('.alpha-tiles button'); const n = await tiles.count(); const labels = [];
for (let k = 0; k < n; k++) labels.push((await tiles.nth(k).textContent() || '').trim());
for (const ch of Array.from(word)) { const idx = labels.indexOf(ch); if (idx >= 0) { await tiles.nth(idx).click().catch(() => {}); labels[idx] = '__'; await pg.waitForTimeout(250); } }
const track = (await pg.locator('.alpha-word-track').first().innerText()).replace(/\s+/g, '');
await pg.getByRole('button', {name: /تحقق من الكتابة/}).first().click().catch(() => {});
const snaps = [];
for (let t = 0; t < 6; t++) {
  await pg.waitForTimeout(1000);
  snaps.push(await pg.evaluate(`(() => { const w = document.querySelector('.word-practice'); const p = document.querySelector('.word-challenge p[role=status]'); return (w ? w.getAttribute('data-word-stage') + '|' + w.getAttribute('data-word-phase') : 'gone') + ' :: ' + (p ? p.textContent + '/' + p.className : 'nostatus'); })()`));
}
await pg.screenshot({path: '/tmp/shot/real-word-pass.png'});
console.log('REAL=' + JSON.stringify({word, stage, track, snaps, net: net.slice(-8)}));
await br.close();
