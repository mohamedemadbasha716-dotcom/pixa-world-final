import {chromium} from 'playwright';
const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const errs: string[] = [];
pg.on('pageerror', (e) => errs.push(e.message.slice(0, 120)));
const mode = process.env.EMPTY_MODE || 'empty-maps';
await pg.route('**/api/language-adventure/zh', async (route) => {
  const res = await route.fetch();
  const body = await res.json();
  const mutated = mode === 'empty-maps' ? {...body, maps: []} : {...body, maps: (body.maps || []).map((m: any) => ({...m, lessons: []}))};
  await route.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify(mutated)});
});
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded'});
await pg.waitForTimeout(20000);
const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
if (await start.count()) { await pg.locator('input').first().fill('بطل التجربة'); await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {}); await pg.waitForTimeout(400); await start.click().catch(() => {}); await pg.waitForTimeout(6000); }
const body = await pg.locator('body').innerText();
console.log('MODE=' + mode);
console.log('page_errors=' + JSON.stringify(errs.slice(0, 3)));
console.log('body=' + body.replace(/\n+/g, ' | ').slice(0, 260));
await pg.screenshot({path: '/tmp/empty-' + mode + '.png'});
await br.close();
