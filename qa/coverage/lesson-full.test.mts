// A whole station, start to finish, in a real browser against a live deployment.
// Each phase is handled by what it actually puts on screen:
//   letter phase  - the pinyin unit is printed in "وحدة البينين: X"; tap X
//   word phase    - tiles plus "تحقق من الكلمة"; tap the tiles in the order of the target word
//   speech phase  - checkbox, "ابدأ المايك", then "تخطّي"
import {chromium} from 'playwright';

const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL || '';
const password = process.env.QA_PASSWORD || '';
const maxSteps = Number(process.env.QA_MAX_STEPS || 60);
let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { console.log((c ? 'PASS ' : 'FAIL ') + m); c ? pass++ : fail++; };

// THIS SCRIPT IS THE ONLY THING IN THE REPO THAT PROVES A LESSON OPENS AND COMPLETES END TO
// END, AND IT HAS NEVER ONCE DONE THAT. It needs a confirmed member account and CI has none, so
// it used to drive a browser until it failed - 1,906 seconds on 23 Dec, 79 per cent of the whole
// suite's run time. It now says so in the first second instead. This is a debt, not a disabled
// test: the day QA_EMAIL and QA_PASSWORD exist, this is the first thing that must go green.
if (!email || !password) {
  console.log('SKIP lesson-full: needs QA_EMAIL and QA_PASSWORD (a confirmed member). This script is the only end-to-end proof that a lesson opens and completes, and it has never run.');
  process.exit(2);
}

const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const body = async () => (await pg.locator('body').innerText()).replace(/\n+/g, ' | ');

await pg.goto(base + '/login', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(2000);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(5000);
ok(!pg.url().includes('/login'), 'signed in');

await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(4000);
if (await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(400);
  await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first().click();
  await pg.waitForTimeout(5000);
}
// if a previous run left a lesson open, the world reopens it; otherwise open station 1
if (!(await pg.getByText(/محطة الدرس/).count())) {
  await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click();
  await pg.waitForTimeout(4500);
}
ok((await pg.getByText(/محطة الدرس/).count()) > 0, 'station 1 is open');

const exitVisible = async () => (await pg.getByText(/^عودة$/).count()) > 0 || (await pg.getByText(/رجوع لخريطة/).count()) > 0;
ok(await exitVisible(), 'the lesson shows a way out at the start');
await pg.getByText(/^عودة$/).first().click().catch(() => {});
await pg.waitForTimeout(1200);
const menu = await body();
ok(/خريطة الدرس/.test(menu), 'the way out offers a way back to the map');
await pg.getByText(/خريطة الدرس/).first().click().catch(() => {});
await pg.waitForTimeout(3500);
await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click().catch(() => {});
await pg.waitForTimeout(4500);

let completed = false;
const seen = new Set<string>();
for (let step = 1; step <= maxSteps; step++) {
  const b = await body();
  if (/أنهيت مهمة|اكتملت المحطة|خلصت المحطة|محطة مكتملة/.test(b)) { completed = true; console.log(`COMPLETED after ${step - 1} stages`); break; }
  const phase = /تحقق من الكلمة/.test(b) ? 'word' : /وحدة البينين:/.test(b) ? 'letter' : /ابدأ المايك|تخطّ|تخطي/.test(b) ? 'speech' : 'other';
  if (!seen.has(phase)) { seen.add(phase); console.log(`first ${phase} phase at stage ${step}`); }
  console.log(`#${step} ${phase}`);
  if (phase === 'word') {
    const target = (b.match(/كوّن الحروف الصينية\s*([^\s|]+)/) || [])[1] || '';
    for (const ch of Array.from(target)) {
      await pg.locator('button').filter({hasText: new RegExp('^' + ch + '$')}).first().click().catch(() => {});
      await pg.waitForTimeout(250);
    }
    await pg.getByRole('button', {name: /تحقق من الكلمة/}).first().click().catch(() => {});
  } else if (phase === 'letter') {
    const target = (b.match(/وحدة البينين: (\S+)/) || [])[1] || '';
    await pg.getByText(/استمع/).first().click().catch(() => {});
    await pg.waitForTimeout(600);
    await pg.locator('button').filter({hasText: new RegExp('^' + target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$')}).first().click().catch(() => {});
  } else if (phase === 'speech') {
    await pg.locator('input[type=checkbox]').check().catch(() => {});
    await pg.getByText(/ابدأ المايك/).first().click().catch(() => {});
    await pg.waitForTimeout(800);
    await pg.getByRole('button', {name: /تخطّ|تخطي/}).first().click().catch(() => {});
  } else {
    await pg.getByRole('button', {name: /التالي|كمّل|متابعة/}).first().click().catch(() => {});
  }
  await pg.waitForTimeout(2200);
}
const finalBody = await body();
ok(seen.has('letter') || seen.has('word'), 'the lesson moved through its phases');
ok(completed, `the station reached its completion screen (phases seen: ${[...seen].join(', ')})`);
if (!completed) console.log('STALLED AT:', finalBody.slice(0, 320));
await pg.screenshot({path: '/tmp/lesson-full-final.png'});
console.log(`\n${pass} passed, ${fail} failed`);
await br.close();
process.exit(fail ? 1 : 0);
