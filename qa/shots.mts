import {chromium} from 'playwright';

// Needs a rendered world, which needs the auth check to ANSWER. CI runs the app against
// placeholder Supabase values, so the check never resolves and this can only time out.
// Skipped with the reason rather than left red: a gate that is always red is a light nobody
// looks at. Re-enable with QA_REAL_SUPABASE=1 in a job that runs a local Supabase (confirmations
// off in its own config) - about half a day of work, written down in qa/QA-STATE.md.
if (!process.env.QA_REAL_SUPABASE) {
  console.log('SKIP needs a resolved auth answer: CI has no Supabase, the app talks to a hosted project, and this script waits for a rendered world.');
  process.exit(2);
}

const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL || '', password = process.env.QA_PASSWORD || '';
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const go = async (r: string, w = 4000) => { await pg.goto(base + r, {waitUntil: 'domcontentloaded', timeout: 60000}); await pg.waitForTimeout(w); };
const text = async () => (await pg.locator('body').innerText()).replace(/\n+/g, ' | ');

// trial visitor, no account
await go('/language-adventure/chinese', 6000);
await pg.screenshot({path: '/tmp/after-trial-gate.png'});
console.log('trial gate:', (await text()).slice(0, 200));
const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
if (await start.count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(400); await start.click();
  await pg.waitForTimeout(6000);
}
await pg.screenshot({path: '/tmp/after-map.png'});
console.log('map:', (await text()).slice(0, 260));

// signed-in landing header
await go('/login', 2500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(7000);
await go('/', 5000);
await pg.screenshot({path: '/tmp/after-landing.png'});
const head = await pg.evaluate(() => [...document.querySelectorAll('header button, button')].slice(0, 14).map((b: any) => (b.textContent || '').trim()).filter(Boolean));
console.log('landing buttons:', JSON.stringify(head));

// the lesson
await go('/language-adventure/chinese', 5000);
const s2 = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
if (await s2.count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(400); await s2.click();
  await pg.waitForTimeout(6000);
}
await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click({timeout: 20000});
await pg.waitForTimeout(5000);
const st = pg.getByRole('button', {name: /ابدأ المهمة/}).first();
if (await st.count()) { await st.click({timeout: 8000}).catch(() => {}); await pg.waitForTimeout(4000); }
await pg.screenshot({path: '/tmp/after-lesson.png'});
console.log('lesson:', (await text()).slice(0, 200));
await br.close();
