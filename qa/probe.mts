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
await pg.waitForTimeout(6000);
const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
if (await start.count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(400); await start.click(); await pg.waitForTimeout(6000);
}
await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click({timeout: 20000});
await pg.waitForTimeout(5000);
const st = pg.getByRole('button', {name: /ابدأ المهمة/}).first();
if (await st.count()) { await st.click({timeout: 8000}).catch(() => {}); await pg.waitForTimeout(4000); }
const rects = await pg.evaluate(`(() => {
  const box = (e) => { const r = e.getBoundingClientRect(); return {x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), text: (e.textContent || '').trim().slice(0, 30)}; };
  const out = {};
  const menuBtn = Array.from(document.querySelectorAll('button')).find((b) => /^(عودة|قائمة)$/.test((b.textContent || '').trim()));
  out.menu = menuBtn ? box(menuBtn) : null;
  out.notice = document.querySelector('.identity-notice') ? box(document.querySelector('.identity-notice')) : null;
  out.stageControls = document.querySelector('.stage-controls') ? box(document.querySelector('.stage-controls')) : null;
  out.stageNum = document.querySelector('.stage-num') ? box(document.querySelector('.stage-num')) : null;
  out.stageGems = document.querySelector('.stage-gems') ? box(document.querySelector('.stage-gems')) : null;
  out.panel = document.querySelector('.lesson-panel') ? box(document.querySelector('.lesson-panel')) : null;
  out.gemCount = document.querySelectorAll('.stage-gems').length;
  return out;
})()`);
console.log(JSON.stringify(rects));
await pg.screenshot({path: '/tmp/probe-top.png', clip: {x: 0, y: 0, width: 390, height: 260}});
await br.close();
