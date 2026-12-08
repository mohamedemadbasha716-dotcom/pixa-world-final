import {chromium} from 'playwright';
const base = 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL, password = process.env.QA_PASSWORD;
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const hits = [];
pg.on('response', async r => { if (r.url().includes('/api/adventure/attempt')) { let b=''; try { b = (await r.text()).slice(0,300); } catch {} hits.push({s: r.status(), req: (r.request().postData()||'').slice(0,300), res: b}); } });
await pg.goto(base + '/login', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(1500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(5000);
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(4500);
await pg.waitForSelector('.lesson-path button', {timeout: 40000}).catch(() => {});
if (!(await pg.locator('.word-practice').count())) { await pg.locator('.lesson-path button').first().click({timeout: 20000}).catch(() => {}); }
await pg.waitForSelector('.word-practice', {timeout: 30000}).catch(() => {});
await pg.waitForTimeout(1200);
const word = (await pg.locator('.word-presentation h2').first().textContent() || '').trim();
const tiles = pg.locator('.alpha-tiles button'); const n = await tiles.count(); const labels = [];
for (let k = 0; k < n; k++) labels.push((await tiles.nth(k).textContent() || '').trim());
for (const ch of Array.from(word)) { const idx = labels.indexOf(ch); if (idx>=0) { await tiles.nth(idx).click().catch(()=>{}); labels[idx]='__'; await pg.waitForTimeout(200); } }
await pg.getByRole('button', {name: /تحقق من الكتابة/}).first().click().catch(() => {});
await pg.waitForTimeout(4000);
console.log('HITS=' + JSON.stringify({word, hits}));
await br.close();
