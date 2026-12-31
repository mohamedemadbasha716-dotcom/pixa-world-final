// Walk a guide lesson end to end and assert the sound contract, from inside the page.
// - every card the lesson shows actually started a take, from a FILE (no blob, no /api/tts)
// - plays are counted by hooking HTMLMediaElement.play in the page, not by reading a log
// Usage: BASE=http://127.0.0.1:3112 node qa/leo-walk.mjs g1u1l1 1280x720
import {chromium} from 'playwright';

const BASE = process.env.BASE || 'http://127.0.0.1:3112';
const lesson = process.argv[2] || 'g1u1l1';
const size = process.argv[3] || '1280x720';
const [w, h] = size.split('x').map(Number);
const PLAY = `${BASE}/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=${lesson}`;
const DEADLINE = Date.now() + Number(process.env.WALK_MS || 95000);

const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: w, height: h}, reducedMotion: 'reduce'});
const pg = await ctx.newPage();

await pg.addInitScript(() => {
  window.__plays = [];
  const p = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    const el = this;
    const src = el.currentSrc || el.src || '';
    const rec = {kind: src.startsWith('blob:') ? 'blob' : (src ? 'file' : 'none'), src: src.split('/').pop(), t: Date.now(), ok: null};
    window.__plays.push(rec);
    const r = p.apply(this, arguments);
    if (r && r.then) r.then(() => { rec.ok = true; }, (e) => { rec.ok = false; rec.err = String((e && e.message) || e); });
    return r;
  };
});

const tts = [];
const voice = [];
pg.on('console', m => { const t = m.text(); if (t.startsWith('[voice] ')) voice.push(t); });
pg.on('request', r => { if (r.url().includes('/api/tts')) tts.push(r.url().replace(BASE, '')); });
pg.on('pageerror', e => console.error('PAGEERROR ' + String(e.message).slice(0, 160)));

await pg.goto(PLAY, {waitUntil: 'domcontentloaded', timeout: 120000});
await pg.waitForSelector('.tw-leo-bar', {timeout: 120000});
await pg.waitForSelector('.c4, [data-card]', {timeout: 60000});
await pg.waitForTimeout(1500);

const snap = () => pg.evaluate(() => {
  const q = s => document.querySelector(s);
  const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false; const st = getComputedStyle(e); return st.visibility !== 'hidden' && st.display !== 'none' && st.opacity !== '0'; };
  const card = q('[data-card]');
  const words = [...document.querySelectorAll('.c4-word')].filter(vis).map(e => e.textContent.trim());
  return {
    card: card ? card.getAttribute('data-card') : '',
    words: words.join('|'),
    finished: !!q('.finished'),
    plays: window.__plays.length,
    hasOpt: [...document.querySelectorAll('.c4-opt')].filter(vis).length,
    hasCheck: !!q('#tw-check') && !q('#tw-check').disabled,
    hasNext: !!q('#tw-next') && vis(q('#tw-next')),
    hasSkip: !!q('#tw-skip') && vis(q('#tw-skip')),
    input: (() => { const i = [...document.querySelectorAll('input[type=text], input:not([type]), textarea')].filter(vis)[0]; return i ? {val: i.value, ph: i.placeholder || ''} : null; })()
  };
});

const click = sel => pg.evaluate(s => { const el = document.querySelector(s); if (el && !el.disabled) { el.click(); return true; } return false; }, sel);

const stages = [];
let cur = null, steps = 0, timedOut = false, skipped = 0;
let lastKey = '', stuck = 0;

const flush = async (why) => {
  if (!cur) return;
  const now = await pg.evaluate(() => window.__plays.length);
  cur.plays = now - cur.playStart;
  cur.endedBy = why;
  stages.push(cur);
  cur = null;
};

for (let i = 0; i < 500; i++) {
  if (Date.now() > DEADLINE) { timedOut = true; break; }
  const s = await snap();
  if (s.finished) { await flush('finished'); break; }
  const key = `${s.card}:${s.words}`;
  stuck = key === lastKey ? stuck + 1 : 0;
  lastKey = key;
  // a control that exists but does nothing is worse than a missing one: after three
  // identical looks, use the app's own skip control with a real click.
  if (stuck >= 3) {
    let moved = false;
    try { await pg.locator('#tw-skip').first().click({timeout: 3000}); moved = true; } catch {}
    if (!moved) { try { await pg.locator('#tw-next').first().click({timeout: 3000}); moved = true; } catch {} }
    if (moved) { skipped++; steps++; lastKey = ''; stuck = 0; await pg.waitForTimeout(800); continue; }
  }
  if (!cur || cur.key !== key) {
    await flush('card-change');
    cur = {key, card: s.card, words: s.words, playStart: s.plays, plays: 0, at: steps};
    console.error(`step ${steps} card=${s.card} words="${s.words}"`);
    await pg.waitForTimeout(700);   // let the stage line and the take fire on their own
    steps++;
    continue;
  }
  let did = false;
  if (s.input && !s.input.val) {
    // a write card: the line to type is the card's own word
    const answer = s.words.split('|')[0] || '';
    did = await pg.evaluate(a => {
      const i = [...document.querySelectorAll('input[type=text], input:not([type]), textarea')].filter(e => e.offsetParent)[0];
      if (!i || !a) return false;
      i.focus(); i.value = a;
      i.dispatchEvent(new Event('input', {bubbles: true}));
      i.dispatchEvent(new Event('change', {bubbles: true}));
      return true;
    }, answer);
    if (did) { steps++; await pg.waitForTimeout(400); continue; }
  }
  if (s.hasOpt) { await click('.c4-opt'); did = true; }
  else if (s.hasNext) { did = await click('#tw-next'); }
  else if (s.hasSkip) {
    // the say card waits for a microphone; the app's own skip control is how a walker leaves it
    try { await pg.locator('#tw-skip').first().click({timeout: 3000}); did = true; }
    catch { did = await click('#tw-skip'); }
    if (did) skipped++;
  }
  else if (s.hasCheck) { did = await click('#tw-check'); }
  else if (await pg.evaluate(() => { const b = document.querySelector('#tw-snd'); if (b) { b.click(); return true; } return false; })) { did = true; }
  if (!did) {
    did = await pg.evaluate(() => {
      const btns = [...document.querySelectorAll('button')].filter(b => !b.disabled && b.offsetParent && !b.closest('.tw-leo-bar'));
      const m = btns.find(b => /التالي|كمّل|تمام|متابعة|واصل|تحقّق|Next|Continue|Check/.test(b.textContent || ''));
      if (m) { m.click(); return true; }
      return false;
    });
  }
  steps++;
  await pg.waitForTimeout(did ? 500 : 600);
}

await flush('end');
const plays = await pg.evaluate(() => window.__plays);
const filePlays = plays.filter(p => p.kind === 'file');
const blobPlays = plays.filter(p => p.kind === 'blob');
const nonePlays = plays.filter(p => p.kind === 'none');
const blocked = plays.filter(p => p.ok === false);
const silentStages = stages.filter(s => s.plays === 0).map(s => `${s.card}:${s.words}`.slice(0, 40));
const finished = (await snap()).finished;

await pg.screenshot({path: `/downloads/walk-${lesson}-${size}.png`});

const res = {
  lesson, size, finished, timedOut, steps,
  stages: stages.length, silentStages: silentStages.slice(0, 8), silentCount: silentStages.length,
  plays: plays.length, filePlays: filePlays.length, blobPlays: blobPlays.length, nonePlays: nonePlays.length,
  blocked: blocked.length, ttsCalls: tts.length,
  uniqueFiles: [...new Set(filePlays.map(p => p.src))].length,
  voiceTake: voice.filter(v => v.startsWith('[voice] take')).length,
  voiceRoute: voice.filter(v => v.startsWith('[voice] route')).length,
  voiceRouteKeys: [...new Set(voice.filter(v => v.startsWith('[voice] route')).map(v => v.slice(14, 90)))].slice(0, 8),
  sample: [...new Set(filePlays.map(p => p.src))].slice(0, 6),
  stageMap: stages.map(s => `${s.card}:${s.words}:${s.plays}`).slice(0, 40)
};

const fails = [];
if (!finished) fails.push('lesson did not reach the end' + (timedOut ? ' (walk deadline hit)' : ''));
if (plays.length === 0) fails.push('nothing played');
if (stages.length === 0) fails.push('no stages reached');
if (filePlays.length < stages.length) fails.push(`file plays ${filePlays.length} < stages ${stages.length}`);
if (silentStages.length) fails.push(`${silentStages.length} stage(s) played nothing`);
if (blobPlays.length) fails.push(`blob plays ${blobPlays.length}`);
if (nonePlays.length) fails.push(`plays with no src ${nonePlays.length}`);
if (blocked.length) fails.push(`blocked plays ${blocked.length}`);
if (tts.length) fails.push(`/api/tts calls ${tts.length}`);
if (res.voiceRoute) fails.push(`${res.voiceRoute} voice lookups fell through to the route`);

console.log(JSON.stringify({...res, fails}, null, 1));
await br.close();
if (fails.length) { console.error('WALK FAIL: ' + fails.join('; ')); process.exit(1); }
console.error('WALK PASS');
