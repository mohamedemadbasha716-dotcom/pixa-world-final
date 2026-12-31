// Walk a guide lesson end to end and assert the sound contract, from inside the page.
// - every stage the lesson shows actually started a take, from a FILE (no blob, no /api/tts)
// - plays are counted by hooking HTMLMediaElement.play in the page, not by reading a log
// The walk does not know card types. It looks for the card's own forward control by what it
// does - the click that moves the stage - so a card type nobody has seen yet still gets walked.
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
pg.on('request', r => { if (r.url().includes('/api/tts')) tts.push(decodeURIComponent(r.url().replace(BASE, ''))); });
pg.on('console', m => { const t = m.text(); if (t.startsWith('[voice] ')) voice.push(t); });
pg.on('pageerror', e => console.error('PAGEERROR ' + String(e.message).slice(0, 160)));

await pg.goto(PLAY, {waitUntil: 'domcontentloaded', timeout: 120000});
await pg.waitForSelector('.tw-leo-bar', {timeout: 120000});
await pg.waitForSelector('[data-card]', {timeout: 60000});
await pg.waitForTimeout(1500);

const snap = () => pg.evaluate(() => {
  const vis = e => {
    if (!e) return false;
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const st = getComputedStyle(e);
    return st.visibility !== 'hidden' && st.display !== 'none' && st.opacity !== '0';
  };
  const q = s => document.querySelector(s);
  const card = q('[data-card]');
  const words = [...document.querySelectorAll('.c4-word')].filter(vis).map(e => e.textContent.trim()).join('|');
  const inp = [...document.querySelectorAll('input[type=text], input:not([type]), textarea')].filter(vis)[0];
  return {
    card: card ? card.getAttribute('data-card') : '',
    words, finished: !!q('.finished'), plays: window.__plays.length,
    input: inp ? {val: inp.value} : null,
    key: (card ? card.getAttribute('data-card') : '') + ':' + words + ':' + (q('.c4-gloss') ? q('.c4-gloss').textContent.trim() : '')
  };
});

// every control that could move the lesson forward, scored: forward verbs first
const controls = () => pg.evaluate(() => {
  const vis = e => {
    if (!e) return false;
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const st = getComputedStyle(e);
    return st.visibility !== 'hidden' && st.display !== 'none' && st.opacity !== '0';
  };
  const FWD = /التالي|متابعة|واصل|كمّل|كمل|تحقّق|تحقق|تخطّي|تخطي|اختار|اختر|جرّب|جرب|next|continue|check|skip|submit|done/i;
  const out = [];
  document.querySelectorAll('button, a[href="#main"], [role=button]').forEach(b => {
    if (!vis(b) || b.disabled) return;
    if (b.closest('.tw-leo-bar') || b.id === 'exit' || (b.className || '').toString().includes('tw-home')) return;
    const t = (b.textContent || '').trim();
    if (b.tagName === 'A' && /انتقل للمحتوى/.test(t)) return;    // the a11y skip link
    // the sound button moves some cards and only replays on others, so it is tried last
    const score = b.id === 'tw-snd' ? -1 : (FWD.test(t + ' ' + (b.getAttribute('aria-label') || '')) ? 1 : 0);
    // an answer option advances the stage too, but it belongs to that one card. Never cache it
    // as the card type's forward control, or every later card of the type gets answered at random.
    const answer = !!b.closest('.c4-opt, .c4-answers, .c4-choices, [data-answer]') || b.classList.contains('c4-opt') ? 1 : 0;
    out.push({id: b.id || '', cls: (b.className || '').toString(), t: t.slice(0, 40), al: b.getAttribute('aria-label') || '', fwd: score, answer});
  });
  return out.sort((a, b) => b.fwd - a.fwd);
});

const clickControl = async (c) => {
  const sel = c.id ? `#${c.id}` : null;
  try {
    if (sel) { await pg.locator(sel).first().click({timeout: 2500}); return true; }
    const byText = c.t ? pg.getByRole('button', {name: c.t.slice(0, 30)}).first() : null;
    if (byText) { await byText.click({timeout: 2500}); return true; }
  } catch {}
  return pg.evaluate(cc => {
    const all = [...document.querySelectorAll('button, a[href="#main"], [role=button]')];
    const el = all.find(b => (cc.id && b.id === cc.id) || (cc.t && (b.textContent || '').trim().slice(0, 40) === cc.t));
    if (el) { el.click(); return true; }
    return false;
  }, c);
};

const stages = [];
let cur = null, steps = 0, timedOut = false, skipped = 0, probes = 0, listenSkipped = 0, stoppedAt = '';
let lastKey = '';
const forwardCache = new Map();   // card type -> control that moved it

const flush = async (why) => {
  if (!cur) return;
  cur.plays = (await pg.evaluate(() => window.__plays.length)) - cur.playStart;
  cur.endedBy = why;
  stages.push(cur);
  cur = null;
};

for (let i = 0; i < 600; i++) {
  if (Date.now() > DEADLINE) { timedOut = true; break; }
  const s = await snap();
  if (s.finished) { await flush('finished'); break; }
  if (s.key !== lastKey) {
    await flush('card-change');
    cur = {key: s.key, card: s.card, words: s.words, playStart: s.plays, plays: 0, at: steps};
    lastKey = s.key;
    console.error(`step ${steps} card=${s.card} words="${s.words}"`);
    await pg.waitForTimeout(700);   // let the stage line and the take fire on their own
    steps++;
    continue;
  }
  // a write card needs its answer before any control will move
  if (s.input && !s.input.val) {
    const answer = s.words.split('|')[0] || '';
    const filled = await pg.evaluate(a => {
      const i = [...document.querySelectorAll('input[type=text], input:not([type]), textarea')].filter(e => e.getBoundingClientRect().width > 0)[0];
      if (!i || !a) return false;
      i.focus(); i.value = a;
      i.dispatchEvent(new Event('input', {bubbles: true}));
      i.dispatchEvent(new Event('change', {bubbles: true}));
      return true;
    }, answer);
    if (filled) { steps++; await pg.waitForTimeout(400); continue; }
  }

  // a listen card: options but no readable answer anywhere on it. Do not guess an answer.
  const listen = await pg.evaluate(() => {
    const opts = [...document.querySelectorAll('.c4-opt')].filter(e => e.getBoundingClientRect().width > 0);
    if (!opts.length) return null;
    const card = document.querySelector('[data-card]');
    const attrs = card ? [...card.querySelectorAll('*')].map(e => ['data-word', 'data-answer', 'data-audio', 'data-src'].map(a => e.getAttribute(a)).filter(Boolean).join(' ')).filter(Boolean).join(' ') : '';
    const audio = [...document.querySelectorAll('audio, [data-audio]')].map(e => e.getAttribute('src') || e.getAttribute('data-audio') || '').filter(Boolean).join(' ');
    return {opts: opts.length, readable: (attrs + ' ' + audio).slice(0, 200)};
  });
  if (listen && !listen.readable) {
    listenSkipped++;
    let left = false;
    try { await pg.locator('#tw-skip').first().click({timeout: 2000}); left = true; } catch {}
    if (!left) { stoppedAt = `listen card with ${listen.opts} options and no readable answer`; await flush('listen-unreadable'); break; }
    steps++; await pg.waitForTimeout(700); continue;
  }

  // forward control: the click that moves the stage, whatever the card is called
  const cached = forwardCache.get(s.card);
  const list = await controls();
  const order = cached ? [cached, ...list.filter(c => c.id !== cached.id || c.t !== cached.t)] : list;
  let moved = false;
  for (const c of order) {
    probes++;
    const ok = await clickControl(c);
    if (!ok) continue;
    await pg.waitForTimeout(650);
    const t = await snap();
    if (t.key !== s.key || t.finished) {
      if (!c.answer) forwardCache.set(s.card, c);
      if (/تخطّي|تخطي|skip/i.test(c.t + c.al)) skipped++;
      moved = true;
      break;
    }
  }
  if (!moved) { await pg.waitForTimeout(400); }
  steps++;
}

await flush('end');
const plays = await pg.evaluate(() => window.__plays);
const filePlays = plays.filter(p => p.kind === 'file');
const blobPlays = plays.filter(p => p.kind === 'blob');
const nonePlays = plays.filter(p => p.kind === 'none');
const blocked = plays.filter(p => p.ok === false);
const silent = stages.filter(s => s.plays === 0).map(s => `${s.card}:${s.words}`.slice(0, 40));
const finished = (await snap()).finished;

await pg.screenshot({path: `/downloads/walk-${lesson}-${size}.png`});

const res = {
  lesson, size, finished, timedOut, steps, probes, skipped,
  listenSkipped, stoppedAt,
  stages: stages.length, silentStages: silent.slice(0, 8), silentCount: silent.length,
  plays: plays.length, filePlays: filePlays.length, blobPlays: blobPlays.length, nonePlays: nonePlays.length,
  blocked: blocked.length, blockedFiles: [...new Set(blocked.map(p => p.src || '(no src)'))].slice(0, 8), ttsCalls: tts.length,
  ttsKeys: [...new Set(tts)].slice(0, 6),
  voiceTake: voice.filter(v => v.startsWith('[voice] take')).length,
  voiceRoute: voice.filter(v => v.startsWith('[voice] route')).length,
  uniqueFiles: [...new Set(filePlays.map(p => p.src))].length,
  learned: [...forwardCache.entries()].map(([k, c]) => `${k || '(none)'} -> ${c.id || c.t}`),
  stageMap: stages.map(s => `${s.card}:${s.words}:${s.plays}`).slice(0, 60)
};

const fails = [];
if (!finished) fails.push('lesson did not reach the end' + (timedOut ? ' (walk deadline hit)' : ''));
if (plays.length === 0) fails.push('nothing played');
if (stages.length === 0) fails.push('no stages reached');
if (silent.length) fails.push(`${silent.length} stage(s) played nothing`);
if (blobPlays.length) fails.push(`blob plays ${blobPlays.length}`);
if (nonePlays.length) fails.push(`plays with no src ${nonePlays.length}`);
if (blocked.length) fails.push(`blocked plays ${blocked.length}`);
if (tts.length) fails.push(`/api/tts calls ${tts.length}`);
if (res.voiceRoute) fails.push(`${res.voiceRoute} voice lookups fell through to the route`);

console.log(JSON.stringify({...res, fails}, null, 1));
await br.close();
if (fails.length) { console.error('WALK FAIL: ' + fails.join('; ')); process.exit(1); }
console.error('WALK PASS');
