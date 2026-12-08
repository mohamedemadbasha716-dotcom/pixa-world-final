// Real user journey against a live deployment.
//
//   QA_BASE=https://pixa-world.vercel.app npm run qa -- --only coverage
//
// The anonymous half runs anywhere. The signed-in half needs QA_EMAIL and
// QA_PASSWORD and is reported as SKIP, never as PASS, when they are absent.
import {chromium} from 'playwright';

const base = process.env.QA_BASE || process.env.QA_BASE_URL || 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL || '';
const password = process.env.QA_PASSWORD || '';
let pass = 0, fail = 0, skip = 0;
const ok = (c: boolean, m: string) => { console.log((c ? 'PASS ' : 'FAIL ') + m); c ? pass++ : fail++; };
const skipped = (m: string) => { console.log('SKIP ' + m); skip++; };

const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const errors: string[] = [];
pg.on('pageerror', (e) => errors.push(e.message.slice(0, 120)));

async function visit(route: string) {
  await pg.goto(base + route, {waitUntil: 'domcontentloaded', timeout: 60000});
  await pg.waitForTimeout(3000);
}
const visible = (sel: string) => pg.locator(sel).filter({visible: true}).count();

// --- anonymous half -------------------------------------------------------
await visit('/');
ok((await pg.locator('h1').count()) > 0, 'landing renders a heading');
const langs = await pg.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href') || '').filter((h) => /language|adventure|world/.test(h)));
ok(langs.length > 0, `landing links into the worlds (${langs.length} links)`);
ok(errors.length === 0, 'landing has no page errors');

await visit('/login');
ok(await pg.locator('input[type=email]').count() === 1, 'login shows an email field');
ok(await pg.locator('input[type=password]').count() === 1, 'login shows a password field');
ok((await pg.locator('button').count()) > 0, 'login shows a submit control');

await visit('/signup');
ok(await pg.locator('input').count() >= 3, 'signup shows name, email and password');
await pg.locator('input[type=password]').first().fill('123');
await pg.locator('button').first().click().catch(() => {});
await pg.waitForTimeout(1200);
ok(pg.url().includes('/signup'), 'signup rejects a short password without leaving the page');

await visit('/language-adventure/chinese');
const gatedLessons = await pg.locator('.lesson-path button').count();
const signIn = await pg.locator('button:has-text("دخول"), a:has-text("دخول")').count();
ok(signIn > 0, 'chinese map shows a sign-in control to a visitor');
ok(gatedLessons === 0, `chinese map offers no lesson buttons to a visitor (found ${gatedLessons})`);

// --- signed-in half -------------------------------------------------------
if (!email || !password) {
  skipped('signed-in journey needs QA_EMAIL and QA_PASSWORD');
} else {
  await visit('/login');
  await pg.locator('input[type=email]').fill(email);
  await pg.locator('input[type=password]').fill(password);
  await pg.locator('button').first().click();
  await pg.waitForTimeout(6000);
  ok(!pg.url().includes('/login'), `login leaves the login page (now ${pg.url()})`);

  await visit('/language-adventure/chinese');
  const lessons = await pg.locator('.lesson-path button').count();
  ok(lessons > 0, `signed-in learner sees lesson stations (${lessons})`);

  if (lessons > 0) {
    await pg.locator('.lesson-path button').first().click();
    await pg.waitForTimeout(4000);
    const started = !pg.url().includes('character-and-map');
    ok(started, `a station opens (${pg.url()})`);
    await pg.screenshot({path: '/tmp/journey-lesson.png'});
    const stageBefore = await pg.locator('body').innerText();
    await pg.reload({waitUntil: 'domcontentloaded'});
    await pg.waitForTimeout(4000);
    ok(!pg.url().includes('/login'), 'a mid-lesson refresh keeps the session');
    const stageAfter = await pg.locator('body').innerText();
    ok(stageBefore.length > 0 && stageAfter.length > 0, 'the lesson still renders after the refresh');
  }
}

console.log(`\n${pass} passed, ${fail} failed` + (skip ? `, ${skip} skipped` : ''));
console.log('page errors:', JSON.stringify(errors.slice(0, 5)));
await br.close();
process.exit(fail ? 1 : 0);
