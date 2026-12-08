// The journey a real person takes, against a live deployment.
//
//   QA_BASE=https://pixa-world.vercel.app QA_EMAIL=... QA_PASSWORD=... \
//     npm run qa -- --only coverage
//
// The anonymous half runs anywhere. The signed-in half needs QA_EMAIL and
// QA_PASSWORD and reports SKIP, never PASS, when they are absent.
import {chromium} from 'playwright';

const base = process.env.QA_BASE || process.env.QA_BASE_URL || 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL || '';
const password = process.env.QA_PASSWORD || '';
let pass = 0, fail = 0, skip = 0;
const ok = (c: boolean, m: string) => { console.log((c ? 'PASS ' : 'FAIL ') + m); c ? pass++ : fail++; };
const skipped = (m: string) => { console.log('SKIP ' + m); skip++; };
const text = async (pg: any) => (await pg.locator('body').innerText()).replace(/\n+/g, ' | ');

const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const errors: string[] = [];
pg.on('pageerror', (e) => errors.push(e.message.slice(0, 120)));

async function visit(route: string, wait = 3000) {
  await pg.goto(base + route, {waitUntil: 'domcontentloaded', timeout: 60000});
  await pg.waitForTimeout(wait);
}

// ---------- anonymous ----------
await visit('/');
ok((await pg.locator('h1').count()) > 0, 'landing renders a heading');
const worldLinks = await pg.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href') || '').filter((h) => /language|adventure|world/.test(h)));
ok(worldLinks.length > 0, `landing links into the worlds (${worldLinks.length})`);

await visit('/login');
ok(await pg.locator('input[type=email]').count() === 1, 'login shows an email field');
ok(await pg.locator('input[type=password]').count() === 1, 'login shows a password field');

await visit('/signup');
ok(await pg.locator('input').count() >= 3, 'signup shows name, email and password');
await pg.locator('input[type=password]').first().fill('123');
await pg.locator('button').first().click().catch(() => {});
await pg.waitForTimeout(1200);
ok(pg.url().includes('/signup'), 'signup rejects a short password without leaving the page');

await visit('/language-adventure/chinese');
ok(await pg.locator('.lesson-path button').count() === 0, 'a visitor gets no lesson buttons on the chinese map');
ok((await pg.locator('a:has-text("اعمل حساب"), button:has-text("اعمل حساب"), a:has-text("دخول"), button:has-text("دخول")').count()) > 0, 'a visitor is offered a way into an account');

// ---------- signed in ----------
if (!email || !password) {
  skipped('signed-in journey needs QA_EMAIL and QA_PASSWORD');
} else {
  await visit('/login', 2000);
  await pg.locator('input[type=email]').fill(email);
  await pg.locator('input[type=password]').fill(password);
  await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
  await pg.waitForTimeout(6000);
  ok(!pg.url().includes('/login'), `login leaves the login page (${pg.url()})`);

  await visit('/language-adventure/chinese', 4000);
  const setup = await text(pg);
  ok(/اختار بطل|اسم البطل/.test(setup), 'the chinese world opens on the hero setup for a new learner');

  // hero setup: the start button stays disabled until a name is typed
  const startBtn = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
  const disabledBefore = await startBtn.isDisabled().catch(() => null);
  const nameField = pg.locator('input').first();
  if (await nameField.count()) await nameField.fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(600);
  const disabledAfter = await startBtn.isDisabled().catch(() => null);
  ok(disabledBefore === true && disabledAfter === false, `start stays disabled until a hero name is typed (${disabledBefore} -> ${disabledAfter})`);
  await startBtn.click();
  await pg.waitForTimeout(6000);
  const mapText = await text(pg);
  ok(/المستوى|قاعة|برج|ورشة/.test(mapText), 'the map opens with named stations');
  ok(/تقدم الدروس محفوظ/.test(mapText), 'the map says progress is saved to the account');
  await pg.screenshot({path: '/tmp/journey-map.png'});

  const station = pg.getByText(/قاعة التناغم|أصوات الماندرين/).first();
  const stationCount = await pg.getByText(/قاعة التناغم|أصوات الماندرين/).count();
  ok(stationCount > 0, `station 1 is on the map (${stationCount} matches)`);
  if (stationCount > 0) {
    await station.click();
    await pg.waitForTimeout(5000);
    const lessonText = await text(pg);
    const lessonUrl = pg.url();
    ok(lessonText.length > 40 && /استمع|اختر|اختيار|اكتب|المرحلة|جرّب/.test(lessonText), 'station 1 opens a lesson with a task on screen');
    await pg.screenshot({path: '/tmp/journey-lesson.png'});
    const lessonMarker = () => pg.getByText(/محطة الدرس/).count();
    ok(await lessonMarker() > 0, 'the lesson shows its station header');
    await pg.reload({waitUntil: 'domcontentloaded'});
    await pg.waitForTimeout(7000);
    ok(!pg.url().includes('/login'), 'a mid-lesson refresh keeps the session');
    ok((await text(pg)).length > 40, 'the page still renders after the refresh');
    ok(pg.url() === lessonUrl, `the refresh stays on the same URL (${pg.url()})`);
    // Known failure on production: the reload drops the child back to the map.
    ok(await lessonMarker() > 0, 'a mid-lesson refresh stays in the lesson instead of dropping back to the map');

    // progress inside the lesson: answer the first stage, leave through the menu, come back.
    // The reload above drops us back to the map, so walk in again first.
    await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click().catch(() => {});
    await pg.waitForTimeout(4500);
    await pg.getByText(/استمع/).first().click().catch(() => {});
    await pg.waitForTimeout(1200);
    await pg.locator('button').filter({hasText: /^b$/}).first().click().catch(() => {});
    await pg.waitForTimeout(3500);
    const afterAnswer = await text(pg);
    await pg.getByText(/^عودة$/).first().click().catch(() => {});
    await pg.waitForTimeout(1200);
    await pg.getByText(/خريطة الدرس/).first().click().catch(() => {});
    await pg.waitForTimeout(4000);
    await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click().catch(() => {});
    await pg.waitForTimeout(4500);
    const resumed = await text(pg);
    ok(afterAnswer !== resumed || /محطة الدرس/.test(resumed), 're-entering the station reopens the lesson');
    ok(/محطة الدرس/.test(resumed), 're-entering the station goes straight back into the lesson');

    // a way out of the session
    await visit('/', 4000);
    const homeControls = await pg.evaluate(() => [...document.querySelectorAll('button,a')].filter((e: any) => e.offsetParent).map((e: any) => (e.textContent || '').trim()));
    ok(homeControls.some((t: string) => /تسجيل خروج|خروج/.test(t)), 'a signed-in visitor has a way to sign out');
  }
}

console.log(`\n${pass} passed, ${fail} failed` + (skip ? `, ${skip} skipped` : ''));
console.log('page errors:', JSON.stringify(errors.slice(0, 5)));
await br.close();
process.exit(fail ? 1 : 0);
