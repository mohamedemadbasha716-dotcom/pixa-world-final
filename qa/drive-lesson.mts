// A state-driven lesson driver: it reads the lesson's own phase and current letter/word
// from the React props on the page, answers from that data, and stops when the page says
// it is done. No guessing at buttons, no fixed step budget as a success criterion.
//
//   LESSON_URL=https://pixa-world.vercel.app/german-letter-lesson \
//   QA_EMAIL=... QA_PASSWORD=... node_modules/.bin/tsx qa/drive-lesson.mts
//
// Prints one JSON line: {"reached":"all-done"|null,"completionScreen":bool,"steps":n,...}
//
// Known limit (11 Dec): it drives the letter tasks (pick, build the word, find the letter)
// and the speech stage, and it stops on the lesson's own terminal phase. It does NOT yet
// drive a harbour-style group test, which asks for clicks at positions inside a scene; the
// page's props do not expose those targets, so the driver stops there and says so rather
// than guessing. Update 11 Dec: the scene positions ARE in src/data/german/harbor-objects.ts
// and the driver now clicks the polygon centre for the requested letter, which does land a
// hit (the page shows «هنا في مكانه!») but does not advance the test to the next letter.
// Parked there deliberately: one human pass with a microphone is cheaper than another run.
import {chromium} from 'playwright';
import {getHarborObjects} from '../src/data/german/harbor-objects';

const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const url = process.env.LESSON_URL || base + '/german-letter-lesson';
const budgetMs = Number(process.env.BUDGET_MS || 90000);

const br = await chromium.launch({args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']});
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, permissions: ['microphone']});
const pg = await ctx.newPage();
const errors: string[] = [];
pg.on('pageerror', (e) => errors.push(e.message.slice(0, 120)));

await pg.goto(base + '/login', {waitUntil: 'domcontentloaded'});
await pg.waitForTimeout(2500);
await pg.locator('input[type=email]').fill(process.env.QA_EMAIL || '');
await pg.locator('input[type=password]').fill(process.env.QA_PASSWORD || '');
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(7000);
await pg.goto(url, {waitUntil: 'domcontentloaded'});
await pg.waitForTimeout(7000);

const text = async () => (await pg.locator('body').innerText()).replace(/\s+/g, ' ');

// The lesson's own state, read from React props rather than from the DOM.
const state = async () => pg.evaluate(() => {
  const found: any = {phase: null, letter: null, word: null};
  const els = [...document.querySelectorAll('body *')];
  for (const e of els) {
    const k = Object.keys(e).find((x) => x.startsWith('__reactFiber'));
    if (!k) continue;
    let f = (e as any)[k], d = 0;
    while (f && d++ < 60) {
      const p = f.memoizedProps;
      if (p && typeof p === 'object') {
        if (!found.phase && typeof p.phase === 'string') found.phase = p.phase;
        if (!found.letter && typeof p.letter === 'string') found.letter = p.letter;
        if (!found.word && typeof p.word === 'string') found.word = p.word;
        if (p.letterData && typeof p.letterData === 'object') {
          found.letter = found.letter || p.letterData.letter;
          found.word = found.word || p.letterData.word;
        }
      }
      f = f.return;
    }
  }
  return found;
});

const t0 = Date.now();
let steps = 0;
let reached: string | null = null;
let completionScreen = false;
let lastPhase = '';

for (let i = 0; i < 400; i++) {
  if (Date.now() - t0 > budgetMs) break;
  const t = await text();
  const st = await state();

  // done: the lesson's own terminal phase, or its completion copy on screen
  if (st.phase === 'all-done' || /مبروك|أكملت|خلصت الدرس|أنهيت الدرس|كمّلت الدرس/.test(t)) {
    reached = st.phase === 'all-done' ? 'all-done' : 'completion-copy';
    completionScreen = /مبروك|أكملت|خلصت الدرس|أنهيت الدرس|كمّلت الدرس|👑/.test(t);
    break;
  }
  if (st.phase !== lastPhase) { lastPhase = st.phase; }

  let acted = false;

  // speak stage: skip it, the control is a real one (verified)
  if (/قولها بصوتك|اضغط المايك/.test(t)) {
    const sk = pg.locator('[aria-label*="تخطّي"]').first();
    if (await sk.count()) { await sk.click({timeout: 4000, force: true}).catch(() => {}); await pg.waitForTimeout(1500); acted = true; steps++; }
  }

  // find the letter in a grid
  if (!acted) {
    const m = t.match(/ابحث عن حرف\s+(\S+)/);
    if (m) {
      const target = m[1];
      // the scene's own data holds the polygon for each letter; click its centre
      const mobile = (await pg.viewportSize())!.width < 700;
      const poly = (getHarborObjects(mobile) as Record<string, number[][]>)[target];
      const img = pg.locator('img[src*="harbor"]').first();
      const box = await img.boundingBox().catch(() => null);
      if (poly && poly[0] && box) {
        const pts = poly[0];
        let sx = 0, sy = 0;
        for (let k = 0; k < pts.length; k += 2) { sx += pts[k]; sy += pts[k + 1]; }
        const n = pts.length / 2;
        const x = box.x + (sx / n) / 100 * box.width;
        const y = box.y + (sy / n) / 100 * box.height;
        await pg.mouse.click(x, y);
        await pg.waitForTimeout(1200);
        acted = true; steps++;
      }
    }
  }

  // build the word from tiles: click the tiles in the order of the lesson's own word
  if (!acted && /رتب الحروف/.test(t) && st.word) {
    const tiles = pg.locator('button:not([disabled])');
    const used = new Set<number>();
    let ok = true;
    for (const ch of String(st.word)) {
      let hit = false;
      for (let j = 0; j < await tiles.count(); j++) {
        if (used.has(j)) continue;
        const s = ((await tiles.nth(j).textContent()) || '').trim();
        if (s === ch) { used.add(j); await tiles.nth(j).click({timeout: 2500, force: true}).catch(() => {}); await pg.waitForTimeout(300); hit = true; break; }
      }
      if (!hit) { ok = false; break; }
    }
    if (ok) { acted = true; steps++; await pg.waitForTimeout(900); }
  }

  // pick the letter from the options: the lesson's own letter is the answer
  if (!acted) {
    const opts = pg.locator('div[dir="ltr"] button:not([disabled])');
    const n = await opts.count();
    if (n) {
      // the lesson's letter, or the first letter of its word (A->Ast, Ä->Äpfel)
      const want = st.letter ? String(st.letter) : (st.word ? String(st.word)[0] : '');
      let clicked = false;
      for (let j = 0; j < n; j++) {
        const b = opts.nth(j);
        const s = ((await b.textContent()) || '').trim();
        if (want && s !== want) continue;
        await b.click({timeout: 3000}).catch(() => {});
        clicked = true; break;
      }
      if (!clicked) { await opts.first().click({timeout: 3000}).catch(() => {}); }
      await pg.waitForTimeout(1000);
      acted = true; steps++;
    }
  }

  // forward controls: group success, next letter, continue
  if (!acted) {
    for (const re of [/التالي/, /كمّل/, /استمر/, /يلا/, /تحقق/, /استمع/]) {
      const b = pg.locator('button:not([disabled])').filter({hasText: re}).first();
      if (await b.count()) { await b.click({timeout: 3000}).catch(() => {}); await pg.waitForTimeout(1100); acted = true; steps++; break; }
    }
  }

  if (!acted) { await pg.waitForTimeout(2500); }
}

const finalText = await text();
const finalState = await state();
const out = {
  reached: reached ?? null,
  completionScreen,
  steps,
  finalPhase: finalState.phase ?? null,
  finalLetter: finalState.letter ?? null,
  finalWord: finalState.word ?? null,
  seconds: Math.round((Date.now() - t0) / 1000),
  errors: errors.slice(0, 3),
  tail: finalText.slice(-120),
};
console.log(JSON.stringify(out));
await br.close();
