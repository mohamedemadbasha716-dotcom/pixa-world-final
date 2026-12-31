// Walk a guide lesson end to end and assert the sound contract.
// - every line the lesson has is actually played from a FILE (no blob, no /api/tts)
// - plays counted by instrumenting HTMLMediaElement.play in the page itself
// Usage: BASE=http://127.0.0.1:3112 node qa/leo-walk.mjs g1u1l1 1280x720 [shots]
import {chromium} from 'playwright';

const BASE = process.env.BASE || 'http://127.0.0.1:3112';
const lesson = process.argv[2] || 'g1u1l1';
const size = process.argv[3] || '1280x720';
const shots = process.argv[4] || 'shots';
const [w, h] = size.split('x').map(Number);
const PLAY = `${BASE}/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play?practice=1&map=1&identity=1&lesson=${lesson}`;

const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: w, height: h}, reducedMotion: 'reduce'});
const pg = await ctx.newPage();

// instrument the page, not the log: every play() call is recorded with what it started
await pg.addInitScript(() => {
  window.__plays = [];
  const p = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    const el = this;
    const src = el.currentSrc || el.src || '';
    const rec = {kind: src.startsWith('blob:') ? 'blob' : (src ? 'file' : 'none'), src: src.split('/').pop(), t: Date.now()};
    window.__plays.push(rec);
    const r = p.apply(this, arguments);
    if (r && r.then) r.then(() => { rec.ok = true; }, (e) => { rec.ok = false; rec.err = String(e && e.message || e); });
    return r;
  };
});

const tts = [];
pg.on('request', r => { if (r.url().includes('/api/tts')) tts.push(r.url().replace(BASE, '')); });
pg.on('pageerror', e => console.log('PAGEERROR ' + String(e.message).slice(0, 200)));

await pg.goto(PLAY, {waitUntil: 'domcontentloaded', timeout: 120000});
await pg.waitForSelector('.tw-leo-bar', {timeout: 120000});
await pg.waitForTimeout(2500);

// what the lesson has, read from the page: one entry per card the walk reaches
const seen = new Map();
let steps = 0, advanced = 0;

const snap = () => pg.evaluate(() => {
  const vis = el => !!el && el.offsetParent !== null;
  const bar = document.querySelector('.tw-leo-bar');
  const card = document.querySelector('.c4, .word-practice, .sentence-practice, .alphabet-stage');
  const words = [...document.querySelectorAll('.c4-word')].filter(vis).map(e => e.textContent.trim());
  const btns = [...document.querySelectorAll('button')].filter(b => vis(b) && !b.closest('.tw-leo-bar') && !b.disabled)
    .map(b => ({t: (b.textContent || '').trim().slice(0, 60), a: b.getAttribute('aria-label') || ''}));
  return {
    cardKey: words.join('|') || (card ? (card.className || '') + ':' + (card.textContent || '').trim().slice(0, 40) : ''),
    words, btns,
    finished: !!document.querySelector('.finished'),
    playBtn: !!bar
  };
});

const press = async (b) => {
  const sel = b.a ? `[aria-label="${b.a.replace(/"/g, '\\"')}"]` : null;
  const loc = sel ? pg.locator(sel).first() : pg.getByRole('button', {name: b.t.slice(0, 40)}).first();
  try { await loc.click({timeout: 4000}); return true; } catch { return false; }
};

const clickBar = async () => {
  try { await pg.locator('.tw-leo-bar').first().click({timeout: 3000}); return true; } catch { return false; }
};

const before = await pg.evaluate(() => window.__plays.length);
for (let i = 0; i < 400; i++) {
  const s = await snap();
  if (s.finished) break;
  steps++;
  if (s.cardKey && !seen.has(s.cardKey)) {
    seen.set(s.cardKey, {playsBefore: await pg.evaluate(() => window.__plays.length)});
    await pg.waitForTimeout(1200);            // the stage line + word take should fire on their own
  }
  // advance: prefer the lesson's own answer/next buttons, never the bar's button
  const adv = s.btns.find(b => /التالي|التالي|next|تحقّق|تحقق|check|متابعة|continue|أكمل|اختر/i.test(b.t + ' ' + b.a)) || s.btns[0];
  if (adv && await press(adv)) { advanced++; await pg.waitForTimeout(900); continue; }
  if (await clickBar()) { await pg.waitForTimeout(900); continue; }
  await pg.waitForTimeout(700);
}

const plays = await pg.evaluate(() => window.__plays);
const cards = [...seen.keys()];
const filePlays = plays.filter(p => p.kind === 'file');
const blobPlays = plays.filter(p => p.kind === 'blob');
const nonePlays = plays.filter(p => p.kind === 'none');
const uniqFiles = [...new Set(filePlays.map(p => p.src))];

if (shots !== 'none') {
  await pg.screenshot({path: `/downloads/walk-${lesson}-${size}.png`});
}

const res = {
  lesson, size, steps, advanced,
  cardsReached: cards.length,
  plays: plays.length, filePlays: filePlays.length, blobPlays: blobPlays.length, nonePlays: nonePlays.length,
  uniqueFiles: uniqFiles.length, ttsCalls: tts.length,
  blocked: plays.filter(p => p.ok === false).length,
  finished: (await snap()).finished,
  sample: uniqFiles.slice(0, 6)
};

const fails = [];
if (plays.length === 0) fails.push('nothing played');
if (res.cardsReached === 0) fails.push('no cards reached');
if (filePlays.length !== res.cardsReached) fails.push(`filePlays ${filePlays.length} != cards ${res.cardsReached}`);
if (blobPlays.length) fails.push(`blob plays ${blobPlays.length}`);
if (tts.length) fails.push(`/api/tts calls ${tts.length}`);
if (res.blocked) fails.push(`blocked plays ${res.blocked}`);
if (nonePlays.length) fails.push(`plays with no src ${nonePlays.length}`);
if (!res.finished) fails.push('lesson did not reach the end');

console.log(JSON.stringify({...res, fails}, null, 1));
await br.close();
if (fails.length) { console.error('WALK FAIL: ' + fails.join('; ')); process.exit(1); }
console.error('WALK PASS');
