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
const box = async (tag: string, file: string) => {
  const rects = await pg.evaluate(`(() => {
    const b = (e) => { const r = e.getBoundingClientRect(); return {x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), text: (e.textContent || '').trim().slice(0, 24)}; };
    const out = {};
    const menu = Array.from(document.querySelectorAll('button')).find((x) => /^(عودة|قائمة)$/.test((x.textContent || '').trim()));
    out.menu = menu ? b(menu) : null;
    out.notice = document.querySelector('.identity-notice') ? b(document.querySelector('.identity-notice')) : null;
    out.sc = document.querySelector('.stage-controls') ? b(document.querySelector('.stage-controls')) : null;
    out.num = document.querySelector('.stage-num') ? b(document.querySelector('.stage-num')) : null;
    out.gems = document.querySelector('.stage-gems') ? b(document.querySelector('.stage-gems')) : null;
    out.hudGems = document.querySelector('#gem-target') ? b(document.querySelector('#gem-target')) : null;
    return out;
  })()`);
  console.log(tag, JSON.stringify(rects));
  await pg.screenshot({path: file, clip: {x: 0, y: 0, width: 390, height: 300}});
};
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded'});
await pg.waitForFunction(() => /اختار بطل|اسم البطل|المستوى|قاعة|برج/.test(document.body.innerText), null, {timeout: 25000}).catch(() => {});
const start = pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first();
if (await start.count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(400); await start.click(); await pg.waitForTimeout(6000);
}
await box('map', '/tmp/p-map.png');
await pg.waitForTimeout(2000);
await pg.getByText(/قاعة التناغم|أصوات الماندرين/).first().click({timeout: 25000});
await pg.waitForTimeout(5000);
await box('words', '/tmp/p-words.png');
const st = pg.getByRole('button', {name: /ابدأ المهمة/}).first();
if (await st.count()) { await st.click({timeout: 8000}).catch(() => {}); await pg.waitForTimeout(4000); }
await box('activity', '/tmp/p-activity.png');
await br.close();
