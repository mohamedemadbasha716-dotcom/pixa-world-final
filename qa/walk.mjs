// Fast lesson walker: acts on the stage that is actually on screen instead of
// clicking blindly. Stops to test the word-writing card when it appears.
import {chromium} from 'playwright';
import fs from 'node:fs';
const expectedList = (() => { try { return JSON.parse(fs.readFileSync(new URL('./expected.json', import.meta.url), 'utf8')); } catch { return []; } })();
const expectedFor = (labels) => expectedList.find((e) => { const w = e.split(/\s+/); return w.length === labels.length && w.every((x) => labels.includes(x)); }) || null;
const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const path = process.env.QA_PATH || 'chinese';
const maxSteps = Number(process.env.QA_MAX_STEPS || 400);
const email = process.env.QA_EMAIL, password = process.env.QA_PASSWORD;

const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
pg.setDefaultTimeout(3500);
const net = [];
pg.on('response', async r => { if (r.url().includes('/api/adventure/attempt')) { let b = ''; try { b = (await r.text()).slice(0, 160); } catch {} net.push(r.status() + ' ' + b); } });

const sig = () => pg.evaluate(`(() => {
  const p = document.querySelector('.lesson-panel');
  const wp = document.querySelector('.word-practice');
  const fa = document.querySelector('.french-alphabet');
  const h = p && p.querySelector('h1');
  const tr = document.querySelector('.alpha-word-track');
  return [p ? 'P' : 'nopanel', h ? h.textContent.slice(0, 40) : '', p ? p.querySelectorAll('button').length : 0,
    wp ? 'WP' + wp.getAttribute('data-word-phase') : '', fa ? 'FA' : '', tr ? 'T' + tr.innerText.replace(/\\s+/g, '').length : '',
    document.querySelectorAll('.letter-choices button').length, document.querySelectorAll('.alpha-tiles button').length,
    document.querySelectorAll('.answers button').length].join('~');
})()`);
async function act(fn, waitMs = 4000) {
  const before = await sig();
  await fn();
  const t0 = Date.now();
  while (Date.now() - t0 < waitMs) {
    await pg.waitForTimeout(200);
    if ((await sig()) !== before) return true;
  }
  return false;
}
const wait = (ms) => pg.waitForTimeout(ms);

await pg.goto(base + '/login', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(1500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(4500);
await pg.goto(base + '/language-adventure/' + path, {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(3500);
if (await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
  await pg.waitForTimeout(300);
  await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first().click({timeout: 12000}).catch(() => {});
  await pg.waitForTimeout(3500);
}
await pg.waitForSelector('.lesson-path button', {timeout: 30000}).catch(() => {});
if (!(await pg.locator('.lesson-panel').count())) {
  await pg.locator('.lesson-path button').first().click({timeout: 12000}).catch(() => {});
  await pg.waitForTimeout(2500);
}
const start = await sig();
console.log('START ' + JSON.stringify({path, sig: start}));

let writeResult = null;
let orderTries = 0;
for (let step = 1; step <= maxSteps; step++) {
  const s = await sig();
  console.log('#' + step + ' ' + s.slice(0, 90));
  const doneInfo = await pg.evaluate(`(() => { const f = document.querySelector('.finished'); const t = /أنهيت مهمة|اكتملت المحطة|خلصت المحطة|محطة مكتملة/.test(document.body.innerText); return f ? 'finished:' + (f.innerText || '').slice(0, 80) : (t ? 'text' : ''); })()`);
  if (doneInfo) { console.log('STATION_DONE at step ' + step + ' ' + doneInfo.replace(/\s+/g, ' ')); break; }

  if (s.startsWith('nopanel')) {
    if (await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).count()) {
      await pg.locator('input').first().fill('بطل التجربة').catch(() => {});
      await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(() => {});
      await wait(400);
      await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first().click({timeout: 12000}).catch(() => {});
      await wait(4000);
      continue;
    }
    const st = pg.locator('.lesson-path button');
    if (await st.count()) { await st.first().click({timeout: 8000}).catch(() => {}); await wait(4000); continue; }
    await wait(2000);
    continue;
  }
  // 1. word-writing card
  if (s.includes('WP0')) {
    const word = ((await pg.locator('.word-presentation h2').first().textContent().catch(() => '')) || '').trim();
    const tiles = pg.locator('.alpha-tiles button'); const n = await tiles.count(); const labels = [];
    for (let k = 0; k < n; k++) labels.push(((await tiles.nth(k).textContent()) || '').trim());
    for (const ch of Array.from(word)) { const label = ch === ' ' ? '␣' : ch; const i2 = labels.indexOf(label); if (i2 >= 0) { await tiles.nth(i2).click().catch(() => {}); labels[i2] = '__'; await wait(180); } }
    const strip = ((await pg.locator('.alpha-word-track').first().innerText().catch(() => '')) || '').replace(/\s+/g, '');
    net.length = 0;
    await pg.getByRole('button', {name: /تحقق من الكتابة/}).first().click().catch(() => {});
    let moved = false; const seen = [];
    for (let t = 0; t < 6; t++) {
      await wait(900);
      const now = await sig();
      const st = await pg.evaluate(`(() => { const p = document.querySelector('.word-challenge p[role=status]'); return p ? p.textContent : 'nostatus'; })()`);
      seen.push(now.split('~')[3] + ':' + st);
      if (!now.includes('WP0')) { moved = true; break; }
      if (st.includes('جرّب')) break;
    }
    writeResult = {path, word, strip, moved, seen, net: net.slice(-2)};
    console.log('WRITE ' + JSON.stringify(writeResult));
    continue;
  }

  // 2. tile-building stage (alphabet example / word build)
  if (Number(s.split('~')[7]) > 0) {
    const h1 = ((await pg.locator('.lesson-panel h1').first().textContent().catch(() => '')) || '').trim();
    const target = (h1.split(/\s+/).pop() || '').trim();
    const tiles = pg.locator('.alpha-tiles button'); const n = await tiles.count(); const labels = [];
    for (let k = 0; k < n; k++) labels.push(((await tiles.nth(k).textContent()) || '').trim());
    const wanted = Array.from(target).map(c => c === ' ' ? '␣' : c).filter(c => labels.includes(c));
    for (const ch of wanted) { const i2 = labels.indexOf(ch); if (i2 >= 0) { await tiles.nth(i2).click().catch(() => {}); labels[i2] = '__'; await wait(160); } }
    await pg.getByRole('button', {name: /تحقق من الكلمة|تحقق/}).first().click({timeout: 3000}).catch(() => {});
    await wait(900);
    continue;
  }

  // 2b. picture-search stage inside the alphabet: tap the named picture, then the advance button
  const promptEl = pg.locator('.search-prompt').first();
  if (await promptEl.count()) {
    const word = (((await promptEl.textContent()) || '').trim().split(/\s+/)[0] || '');
    if (word) {
      const hot = pg.locator(`[aria-label="عنصر ${word}"]`).first();
      if (await hot.count()) { await hot.click({timeout: 2000}).catch(() => {}); await wait(650); }
    }
    const adv = pg.getByRole('button', {name: /العنصر التالي|المجموعة التالية/});
    if (await adv.count()) { await adv.first().click({timeout: 2500}).catch(() => {}); await wait(750); }
    continue;
  }

  if (s.includes('رتّب') && !globalThis.__orderDumped) {
    globalThis.__orderDumped = 1;
    const html = await pg.evaluate(() => { const a = document.querySelector('.lesson-panel .activity') || document.querySelector('.lesson-panel'); if (!a) return 'noactivity'; const classes = [...new Set([...a.querySelectorAll('*')].map((e) => String(e.className)).filter(Boolean))]; const texts = [...a.querySelectorAll('button')].map((b) => (b.textContent || '').trim().slice(0, 14)); return JSON.stringify({classes, texts}); });
    console.log('ORDERDOM ' + html);
  }

  // 2c. order-the-sentence task: fill the track in the sentence's own order, then verify
  const bank = pg.locator('.word-bank button');
  const bankN = await bank.count();
  if (bankN > 0) {
    const labels = [];
    for (let i = 0; i < bankN; i++) labels.push((((await bank.nth(i).textContent()) || '').trim()));
    const exp = expectedFor(labels);
    const order = exp ? exp.split(/\s+/) : labels.slice();
    for (const w of order) {
      const i2 = labels.indexOf(w);
      if (i2 >= 0) { await bank.nth(i2).click({timeout: 1500}).catch(() => {}); labels[i2] = '__'; await wait(200); }
    }
    const track = await pg.evaluate(() => { const t = document.querySelector('.sentence-track'); return t ? t.innerText.replace(/\s+/g, ' ') : 'notrack'; });
    const fbox = await pg.evaluate(() => { const b = document.querySelector('.stage-footer button.primary'); if (!b) return 'nofooter'; const r = b.getBoundingClientRect(); return Math.round(r.y) + '+' + Math.round(r.height) + ' vh' + window.innerHeight + ' dis' + (b.hasAttribute('disabled') ? 1 : 0); });
    const verify = pg.locator('.stage-footer button.primary').first();
    const enabled = await verify.isEnabled().catch(() => null);
    await verify.click({timeout: 5000}).catch((e) => console.log('FOOTCLICKERR ' + String(e).slice(0, 120)));
    await wait(1600);
    const status = await pg.evaluate(() => { const p = document.querySelector('.activity p[role=status]'); return p ? p.textContent + '/' + p.className : 'nostatus'; });
    console.log('ORDER ' + JSON.stringify({labels0: order.join('|'), exp, track, enabled, fbox, status}));
    continue;
  }

  // 3. choice stages: letter choices, answers, applied use
  const choices = pg.locator('.letter-choices button, .answers button');
  const cn = await choices.count();
  if (cn > 0) {
    let moved = false;
    for (let i = 0; i < cn; i++) {
      moved = await act(async () => { await choices.nth(i).click({timeout: 1500}).catch(() => {}); }, 1800);
      if (moved) break;
    }
    if (!moved) { await wait(400); }
    continue;
  }

  // 4. speech / skip / continue
  const mic = pg.getByText(/المايك/).first();
  if (await mic.count()) {
    await mic.click({timeout: 2000}).catch(() => {});
    await wait(700);
    await pg.getByRole('button', {name: /تخطّ|تخطي/}).first().click({timeout: 2500}).catch(() => {});
    await wait(1200);
    continue;
  }
  const skip = pg.getByRole('button', {name: /تخطّ|تخطي|كمّل|متابعة|التالي|المرحلة التالية|كمّل لتدريب/});
  if (await skip.count()) {
    await skip.first().click({timeout: 2000}).catch(() => {});
    await wait(900);
    continue;
  }
  const primary = pg.locator('.lesson-panel button.primary:not([disabled])').first();
  if (await primary.count()) { await primary.scrollIntoViewIfNeeded().catch(() => {}); await primary.click({timeout: 2500, force: true}).catch(() => {}); await wait(900); continue; }
  const primaryAny = pg.locator('.lesson-panel button:not([disabled])').last();
  if (await primaryAny.count()) { await primaryAny.click({timeout: 2000}).catch(() => {}); await wait(900); continue; }
  await wait(600);
}
console.log('RESULT ' + JSON.stringify({path, start, writeResult, net: net.slice(-4)}));
await br.close();
