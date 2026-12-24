// A child's path through the English world, on the page children actually use.
//
// The older iframe scripts drove /api/english-adventure/play, which serves memberApp and is
// not reachable from production any more (see docs/readiness.md). This one drives the live
// React page instead: the hero gate, the map, a station pin, a real task, the feedback, the
// advance, and back to the map. It runs as a guest, so it needs no account and no secret.
//
// Every assertion fails if the control it uses disappears. Proven by breaking it once.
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
const results: string[] = [];
const ok = (m: string) => { results.push(m); console.log('PASS ' + m); };
const fail = (m: string) => { console.log('FAIL ' + m); process.exitCode = 1; };

const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const body = async () => (await pg.locator('body').innerText()).replace(/\s+/g, ' ');

await pg.goto(base + '/english-adventure?map=1', {waitUntil: 'domcontentloaded'});
await pg.waitForTimeout(5000);

// the hero gate: a name, one hero, then the journey
const nameInput = pg.locator('input[type=text]').first();
if (await nameInput.count()) {
  await nameInput.fill('بطل');
  await pg.waitForTimeout(400);
  ok('the hero gate asks for a name');
}
const pick = pg.getByRole('button', {name: /اختار بطلك/}).first();
if (!(await pick.count())) { fail('no «اختار بطلك» control on the hero gate'); }
else { await pick.click(); await pg.waitForTimeout(600); ok('a hero can be chosen'); }
const start = pg.getByRole('button', {name: /ابدأ رحلتك/}).first();
if (!(await start.count())) { fail('no «ابدأ رحلتك» control on the hero gate'); }
else { await start.click(); await pg.waitForTimeout(5000); }

// the map
const pin = pg.locator('button').filter({hasText: /ميناء الحروف/}).first();
if (!(await pin.count())) { fail('the map has no «ميناء الحروف» station pin'); }
else {
  ok('the map shows the first station pin');
  await pin.click();
  await pg.waitForTimeout(4000);
}

// the lesson: a letter task with options
await pg.waitForFunction(() => /لاقي نفس الحرف تحت|اختر الحرف الصحيح/.test(document.body.innerText), null, {timeout: 20000}).catch(() => {});
const taskText = await body();
if (!/لاقي نفس الحرف تحت|اختر الحرف الصحيح/.test(taskText)) { fail('the station did not open a letter task'); }
else ok('tapping the pin opens a lesson task');

// the prompt names the letter to pick; answer it from the prompt, not by guessing
const named = taskText.match(/(?:select the letter|ودوس على نفس الشكل\s*👂?)\s+([A-Za-zÄÖÜäöüß])/i);
const target = named ? named[1] : '';
if (!target) { fail('the task prompt does not name the letter to select'); }
else {
  const before = await body();
  const option = pg.locator('button').filter({hasText: new RegExp('^\\s*' + target + '\\s*$')}).first();
  if (!(await option.count())) { fail('no option button for the letter ' + target); }
  else {
    await option.click();
    await pg.waitForTimeout(1800);
    const after = await body();
    if (after === before) { fail('answering the task changed nothing on screen'); }
    else ok('answering the task is acknowledged and the task moves on');
  }
}

// and the child can get back to the map
const back = pg.locator('button').filter({hasText: /^الخريطة$|العودة للخريطة/}).first();
if (!(await back.count())) { fail('no way back to the map from the lesson'); }
else {
  await back.click();
  await pg.waitForTimeout(2500);
  const backText = await body();
  if (/المحطات بتتفتح بالترتيب/.test(backText)) ok('the child can return to the map');
  else fail('returning from the lesson did not land on the map');
}

await br.close();
console.log(`${results.length} checks passed`);
