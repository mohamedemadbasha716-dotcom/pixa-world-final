// Desktop coverage, speed, and the locked station, against production.
import {chromium} from 'playwright';

// Needs a confirmed member account. With no session the app stops at «سجّل الدخول بحسابك الأول»,
// so anything that waits for a map or a hero gate cannot get past it - the same wall as
// lesson-full, not a rendering bug. Skipped with the reason rather than left red, and the
// re-enable condition is one test account that can sign in (QA_EMAIL and QA_PASSWORD in CI).
if (!process.env.QA_EMAIL || !process.env.QA_PASSWORD) {
  console.log('SKIP needs a confirmed member account: the app has no guest path into a world, and this script waits for one.');
  process.exit(2);
}



const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { console.log((c ? 'PASS ' : 'FAIL ') + m); c ? pass++ : fail++; };
const br = await chromium.launch();

// ---------- desktop 1280x800 ----------
{
  const ctx = await br.newContext({viewport: {width: 1280, height: 800}});
  const pg = await ctx.newPage();
  const t0 = Date.now();
  await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded', timeout: 60000});
  await pg.waitForFunction(() => /اختار بطل|اسم البطل|المستوى|قاعة|برج/.test(document.body.innerText), null, {timeout: 30000}).catch(() => {});
  const heroMs = Date.now() - t0;
  const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
  if (await start.count()) {
    await pg.locator('input').first().fill('بطل التجربة');
    await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
    await pg.waitForTimeout(400); await start.click();
  }
  const t1 = Date.now();
  await pg.waitForFunction(() => /قاعة|برج|ورشة|المستوى/.test(document.body.innerText), null, {timeout: 30000}).catch(() => {});
  const mapMs = Date.now() - t1;
  ok(/قاعة|برج|ورشة/.test(await pg.locator('body').innerText()), 'desktop: the map opens at 1280x800');
  await pg.screenshot({path: '/tmp/desktop-map.png'});
  await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click({timeout: 25000}).catch(() => {});
  await pg.waitForTimeout(5000);
  ok(/محطة الدرس/.test(await pg.locator('body').innerText()), 'desktop: a station opens its lesson');
  await pg.screenshot({path: '/tmp/desktop-lesson.png'});
  console.log(`TIMING hero_visible_ms=${heroMs} map_visible_ms=${mapMs}`);
  // locked station: the one marked locked must explain itself, not do nothing
  await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded'});
  await pg.waitForTimeout(6000);
  const locked = pg.locator('.lesson-path button.is-locked, .lesson-path button[data-locked="1"]').first();
  if (await locked.count()) {
    const before = pg.url();
    await locked.click({force: true, timeout: 10000}).catch(() => {});
    await pg.waitForTimeout(4000);
    const after = pg.url();
    const body = await pg.locator('body').innerText();
    ok(after !== before || /اشتراك|الدرس الأول مجاني|باقي الدروس/.test(body), `locked station explains itself (${before} -> ${after})`);
  } else {
    console.log('SKIP no locked station on this account map');
  }
  await ctx.close();
}
console.log(`\n${pass} passed, ${fail} failed`);
await br.close();
process.exit(fail ? 1 : 0);
