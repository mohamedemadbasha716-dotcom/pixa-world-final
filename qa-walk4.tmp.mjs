import {chromium} from 'playwright';
import fs from 'fs';
const U = process.argv[2];
const PIN = Number(process.argv[3] || 0);
const TAG = process.argv[4] || 'unit';
const MAX = Number(process.argv[5] || 400);
const LJSON = process.env.LJSON || '/tmp/l.json';
const T = JSON.parse(fs.readFileSync(LJSON, 'utf8')).tasks;
// The lesson json must be the one for TAG: a stale /tmp/l.json gave the walker
// another unit's words, which is why unit 10's gloss lookup kept missing.
if (process.env.VERBOSE) console.log('lesson json', LJSON, 'tasks', T.length);

const bare = (w) => String(w).replace(/[.,!?؛]+$/, '').trim();
const key = (prompt, opts) => String(prompt).trim() + '||' + opts.map((o) => String(o).trim()).sort().join('|');
const byKey = new Map();
for (const t of T) if (t.options && t.options.length) byKey.set(key(t.prompt, t.options), t);
const tileKey = (ws) => ws.map((w) => bare(w).toLowerCase()).sort().join('|');
const byTiles = new Map();
for (const t of T) if ((t.type === 'order' || t.type === 'word-order') && t.words) byTiles.set(tileKey(t.words), t);
const norm = (x) => String(x || '').replace(/[\s\u200e\u200f\u00a0]+/g, '');
const byGloss = new Map();
for (const t of T) { const g = norm(t.gloss || t.ar || ''); if (g && !byGloss.has(g)) byGloss.set(g, t); }
const byText = new Map();
for (const t of T) if (t.text) byText.set(String(t.text).trim().toLowerCase(), t);

const b = await chromium.launch({executablePath: '/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome', args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio']});
const c = await b.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 2});
const p = await c.newPage();
await p.goto(U, {waitUntil: 'domcontentloaded', timeout: 60000});
await p.waitForTimeout(2500);
await p.locator('.u-pin:not(.u-lock)').nth(PIN).click({force: true, timeout: 5000}).catch(() => {});
await p.waitForTimeout(1500);
await p.evaluate(() => { const t = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('يلا نبدأ')); if (t) t.click(); });
await p.waitForTimeout(4000);
const f = p.frames()[1];
if (!f) { console.log('NO IFRAME'); process.exit(0); }
const probe = () => f.evaluate(() => {
  const q = (s) => document.querySelector(s);
  return {
    done: !!q('.result'),
    result: q('.result') ? q('.result').innerText.replace(/\n+/g, ' | ').slice(0, 400) : '',
    badge: (q('.tw-badge') || {}).textContent || '',
    chip: (q('.tw-card .tw-word') || {}).textContent || '',
    skip: !!q('#tw-skip'),
    gloss: (q('.wc-gloss') || q('.tw-card .tw-ar') || {}).textContent || '',
    next: !!q('#tw-next'), write: !!q('#tw-in'), mic: !!q('#tw-mic'),
    reading: !!q('#tw-reading'),
    opts: [...document.querySelectorAll('.tw-opt')].map((x) => x.textContent.trim()),
    tiles: [...document.querySelectorAll('[data-w]')].map((x) => [x.getAttribute('data-w'), x.textContent.trim()]),
    counter: (q('.tw-hud-mid .tw-lesson') || {}).textContent || '',
  };
});
let writeN = 0;
let cards = 0, lastSig = '', tries = {}, stall = 0;
let finished = false;
for (let i = 0; i < MAX; i++) {
  const s = await probe();
  if (s.done) {
    const nav = await p.evaluate(() => (document.querySelector('nav') ? document.querySelector('nav').innerText.replace(/\n/g, ' ') : ''));
    console.log('ENDING at', nav, '| cards drawn:', cards);
    console.log('RESULT:', s.result);
    await p.screenshot({path: '/downloads/ending-' + TAG + '.png'});
    finished = true;
    break;
  }
  const sig = s.badge + '|' + s.chip.slice(0, 30) + '|' + s.opts.join(',') + '|' + s.tiles.length;
  if (sig !== lastSig) { cards++; lastSig = sig; stall = 0; } else { stall++; }
  if (process.env.VERBOSE) console.log('card', cards, s.badge, '|', (s.chip||s.gloss).slice(0,24), '| opts', s.opts.length, '| tiles', s.tiles.length);
  if (stall > 8) { console.log('STALL at card', cards, JSON.stringify({badge: s.badge, chip: s.chip, opts: s.opts, tiles: s.tiles.length})); await p.screenshot({path: '/downloads/stall-' + TAG + '.png'}); break; }
  if (s.next) { await f.locator('#tw-next').click({force: true, timeout: 1500}).catch(() => {}); await p.waitForTimeout(110); continue; }
  if (s.skip) { await f.locator('#tw-skip').click({ timeout: 2000 }).catch(() => {}); await page.waitForTimeout(500); continue; }
if (s.write) { const word = (byGloss.get(norm(s.gloss)) || {}).text || ((T[writeN] || {}).text || '') || s.chip.trim(); writeN++; if (process.env.VERBOSE) console.log('WRITE', JSON.stringify(s.gloss), '->', JSON.stringify(word), 'glossKeys', byGloss.size); await f.locator('#tw-in').fill(word).catch(() => {}); await p.waitForTimeout(80); await f.locator('#tw-check').click({force: true, timeout: 1500}).catch(() => {}); await p.waitForTimeout(260); continue; }
  if (s.mic) { await f.locator('#tw-mic').click({force: true, timeout: 1500}).catch(() => {}); await p.waitForTimeout(500); const sk = f.locator('button:has-text("تخطّي")'); if (await sk.count()) await sk.first().click({force: true, timeout: 1500}).catch(() => {}); await p.waitForTimeout(300); continue; }
  if (s.opts.length) {
    const t = byKey.get(key(s.chip, s.opts));
    if (s.reading) { await f.locator('#tw-reading').click({force: true, timeout: 1200}).catch(() => {}); await p.waitForTimeout(120); }
    const want = t ? String(t.answer) : '';
    const idx = s.opts.findIndex((o) => o === want);
    const k = sig;
    tries[k] = (tries[k] || 0) + 1;
    const pick = idx >= 0 ? idx : (tries[k] - 1) % s.opts.length;
    await f.locator('.tw-opt').nth(pick).click({force: true, timeout: 1500}).catch(() => {});
    await p.waitForTimeout(340); continue;
  }
  if (s.tiles.length) {
    const words = s.tiles.map(([, w]) => w);
    const t = byTiles.get(tileKey(words));
    const want = t ? String(t.answer) : words.join(' ');
    const seq = want.split(/\s+/).map(bare);
    const used = new Set();
    for (const w of seq) {
      let k = s.tiles.findIndex(([i2, x]) => !used.has(i2) && bare(x) === w);
      if (k < 0) k = s.tiles.findIndex(([i2]) => !used.has(i2));
      if (k < 0) break;
      used.add(s.tiles[k][0]);
      await f.locator('[data-w="' + s.tiles[k][0] + '"]').click({force: true, timeout: 1500}).catch(() => {});
      await p.waitForTimeout(45);
    }
    await f.locator('#tw-ord').click({force: true, timeout: 1500}).catch(() => {});
    await p.waitForTimeout(380); continue;
  }
  console.log('STALL at card', cards, JSON.stringify({badge: s.badge, chip: s.chip}));
  await p.screenshot({path: '/downloads/stall-' + TAG + '.png'});
  break;
}
if (!finished) console.log('did not reach the ending; cards drawn:', cards);
await b.close();
