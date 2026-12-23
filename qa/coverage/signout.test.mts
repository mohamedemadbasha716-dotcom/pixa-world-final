// Sign-out on a shared device, against a live deployment.
//
//   QA_BASE=https://pixa-world.vercel.app QA_EMAIL=... QA_PASSWORD=... \
//     npx tsx --import ./qa/register-hooks.mjs qa/coverage/signout.test.mts
//
// What it proves: a signed-in learner can end the session from inside a
// lesson, the device is really signed out (no stored session, and the world
// comes back as the no-saving trial), and signing back in returns to the same
// lesson rather than starting over.
import {chromium} from 'playwright';

const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL || '';
const password = process.env.QA_PASSWORD || '';
let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { console.log((c ? 'PASS ' : 'FAIL ') + m); c ? pass++ : fail++; };
const text = async (pg: any) => (await pg.locator('body').innerText()).replace(/\n+/g, ' | ');

const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const errors: string[] = [];
pg.on('pageerror', (e) => errors.push(e.message.slice(0, 120)));
const visit = async (route: string, wait = 4000) => {
  await pg.goto(base + route, {waitUntil: 'domcontentloaded', timeout: 60000});
  await pg.waitForTimeout(wait);
};

// wait until either the hero setup or the map is on screen, then get to the map
async function reachMap(tag: string) {
  await pg.waitForFunction(() => /اختار بطل|اسم البطل|المستوى|قاعة|برج|ورشة/.test(document.body.innerText), null, {timeout: 25000}).catch(() => {});
  const body = await text(pg);
  console.log(`  [${tag}] on screen: ${body.slice(0, 160)}`);
  const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
  if (await start.count()) {
    const nameField = pg.locator('input').first();
    if (await nameField.count()) await nameField.fill('بطل التجربة');
    await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
    await pg.waitForTimeout(500);
    await start.click().catch(() => {});
    await pg.waitForTimeout(6000);
  }
}

const storedSession = () => pg.evaluate(() => Object.keys(localStorage).filter((k) => /auth-token/.test(k)).length);

if (!email || !password) {
  console.log('SKIP signed-out session test needs QA_EMAIL and QA_PASSWORD');
  process.exit(2);
}

// ---------- sign in and get into a lesson ----------
await visit('/login', 2500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(6000);
ok(!pg.url().includes('/login'), `signed in (${pg.url()})`);

await visit('/language-adventure/chinese', 4000);
await reachMap('first entry');
ok(/تقدم الدروس محفوظ/.test(await text(pg)), 'the map says progress is saved to this account');
console.log('  [map] ' + (await text(pg)).slice(0, 200));

await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click({timeout: 20000});
await pg.waitForTimeout(5000);
const before = await text(pg);
ok(/محطة الدرس/.test(before), 'inside a lesson before signing out');
const lessonUrl = pg.url();
await pg.screenshot({path: '/tmp/signout-1-lesson.png'});

// ---------- sign out from the world menu ----------
await pg.getByText(/^عودة$/).first().click();
await pg.waitForTimeout(1200);
const menu = await text(pg);
ok(/تسجيل خروج/.test(menu), 'the lesson menu offers تسجيل خروج');
await pg.screenshot({path: '/tmp/signout-2-menu.png'});
await pg.getByText(/^تسجيل خروج$/).first().click();
await pg.waitForTimeout(5000);
ok(!pg.url().includes('language-adventure'), `signing out leaves the world (${pg.url()})`);
ok((await storedSession()) === 0, `no session left on the device (${await storedSession()} stored session keys)`);

// ---------- the same device, now without the account ----------
await visit('/language-adventure/chinese', 5000);
const after = await text(pg);
ok(!/تقدم الدروس محفوظ/.test(after), 'the world comes back as the no-saving trial, not the account');
await pg.screenshot({path: '/tmp/signout-3-signed-out.png'});

// ---------- signing back in returns to the same lesson ----------
await visit('/login', 2500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(6000);
await visit('/language-adventure/chinese', 4500);
await reachMap('after signing back in');
await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click({timeout: 20000});
await pg.waitForTimeout(5000);
const back = await text(pg);
ok(/محطة الدرس/.test(back), 'signing back in returns to the same lesson');
ok(pg.url() === lessonUrl, `and to the same URL (${pg.url()})`);
await pg.screenshot({path: '/tmp/signout-4-back-in.png'});

console.log(`\n${pass} passed, ${fail} failed`);
console.log('page errors:', JSON.stringify(errors.slice(0, 5)));
await br.close();
process.exit(fail ? 1 : 0);
