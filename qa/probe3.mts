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
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded'});
await pg.waitForFunction(() => /اختار بطل|اسم البطل|المستوى|قاعة|برج/.test(document.body.innerText), null, {timeout: 25000}).catch(() => {});
const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
if (await start.count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(400); await start.click(); await pg.waitForTimeout(6000);
}
await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click({timeout: 25000});
await pg.waitForTimeout(5000);
const info = await pg.evaluate(`(() => {
  const nav = document.querySelector('.stage-controls');
  const label = nav ? nav.querySelector('label') : null;
  return {nav: nav ? nav.outerHTML.slice(0, 700) : null, label: label ? label.innerHTML.slice(0, 400) : null};
})()`);
console.log(JSON.stringify(info));
await br.close();
