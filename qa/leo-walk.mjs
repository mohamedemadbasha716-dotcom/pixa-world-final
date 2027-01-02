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
const DEMO = process.env.DEMO || 'u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e';
const PLAY = process.env.PLAY_URL || `${BASE}/api/${DEMO}/play?practice=1&map=1&identity=1&lesson=${lesson}`;
const DEADLINE = Date.now() + Number(process.env.WALK_MS || 95000);

// An order card does not always print the English sentence: several print only the Arabic line and
// hand the chips over shuffled. Guessing the sentence from its capital letter breaks the moment two
// chips are capitalised (Europe / The), and then the same wrong rotation is retried forever. So read
// the card's own expected answer out of the lesson payload, keyed by the set of words on the card.
const lessonAnswers = await (async () => {
  const out = {};
  try {
    const map = new URL(PLAY).searchParams.get('map') || '1';
    const r = await fetch(`${BASE}/api/${DEMO}/lesson?id=${lesson}&practice=1&map=${map}`);
    const j = await r.json();
    const key = a => a.trim().split(/\s+/).map(w => w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '').toLowerCase()).filter(Boolean).sort().join(' ');
    for (const t of (j.tasks || [])) {
      const a = t.answer || t.sentence;
      if (!a || !/\s/.test(a)) continue;
      // one token per chip: split on spaces only and trim the ends, so "high-quality" stays one
      // word, exactly as the card hands it over.
      const tokens = a.trim().split(/\s+/).map(w => w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '')).filter(Boolean);
      out[key(a)] = tokens;
    }
  } catch (e) {}
  return out;
})();
console.error('ANSWERS ' + Object.keys(lessonAnswers).length);

const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: w, height: h}, reducedMotion: 'reduce'});
const pg = await ctx.newPage();

// The player tells the page where it is: window.parent.postMessage({type:'pixa-stage',index,total}).
// It never renders a `.finished` element, so the walk reads the end from the player's own stage
// message instead of from a class that does not exist.
await pg.addInitScript(() => {
  window.__stage = null;
  window.addEventListener('message', e => {
    const d = e && e.data;
    if (d && d.type === 'pixa-stage' && typeof d.index === 'number' && typeof d.total === 'number') {
      window.__stage = {index: d.index, total: d.total};
    }
  });
});

await pg.addInitScript(() => {
  window.__plays = [];
  // the device voice is audible to a child but never touches an audio element, so it is counted
  // separately: a card that spoke through it is not silent, and calling it silent is a false alarm.
  window.__spoken = [];
  try {
    const sp = window.speechSynthesis;
    if (sp) {
      const orig = sp.speak.bind(sp);
      sp.speak = function (u) { window.__spoken.push(String(u && u.text || '').slice(0, 80)); return orig(u); };
    }
  } catch (e) {}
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

// ONLY_CARD keeps one card in the lesson, so a single order card can be walked end to end in
// seconds instead of after a twenty-minute lesson.
if (process.env.ONLY_CARD) {
  await pg.route(/\/lesson\?/, async route => {
    try {
      const res = await route.fetch(); const j = await res.json();
      const one = (j.tasks || []).filter(t => t.id === process.env.ONLY_CARD);
      if (one.length) { j.tasks = one; console.error('ONLY-CARD ' + process.env.ONLY_CARD); }
      await route.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify(j)});
    } catch (e) { await route.continue(); }
  });
}
await pg.goto(PLAY, {waitUntil: 'domcontentloaded', timeout: 120000});
// a lesson cut to one card opens on the station intro, so take the player's own start button first
await pg.waitForTimeout(1200);
await pg.evaluate(() => { const b = document.querySelector('#start') || [...document.querySelectorAll('button')].find(x => /ابدأ المغامرة/.test(x.textContent || '')); if (b && b.getBoundingClientRect().width) b.click(); });
await pg.waitForTimeout(1500);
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
    words,
    finished: !!q('.finished') || !!(window.__stage && window.__stage.total > 0 && window.__stage.index >= window.__stage.total),
    stageAt: window.__stage ? window.__stage.index + '/' + window.__stage.total : null,
    plays: window.__plays.length,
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
    if (sel) {
      const el = pg.locator(sel).first();
      // a touch layout can listen for the tap rather than the click, so both are tried
      try { await el.tap({timeout: 2500}); return true; } catch {}
      await el.click({timeout: 2500});
      return true;
    }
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
const answers = new Map();
const orderCards = [];
let orderIncomplete = 0;
let orderSolved = 0;
let sameKey = 0, optTry = 0;
let lastKey = '';
const forwardCache = new Map();   // card type -> control that moved it

const flush = async (why) => {
  if (!cur) return;
  cur.plays = (await pg.evaluate(() => window.__plays.length)) - cur.playStart;
  const spokenNow = await pg.evaluate(() => (window.__spoken || []).length);
  cur.spoken = spokenNow - (cur.spokenStart || 0);
  cur.spokenStart = spokenNow;
  cur.voice = voice.length - (cur.voiceStart || 0);
  cur.tts = tts.length - (cur.ttsStart || 0);
  cur.voiceLines = voice.slice(cur.voiceStart || 0).map(v => v.slice(0, 90));
  cur.ttsLines = tts.slice(cur.ttsStart || 0).map(v => v.slice(0, 90));
  cur.endedBy = why;
  stages.push(cur);
  cur = null;
};

for (let i = 0; i < 2400; i++) {
  if (Date.now() > DEADLINE) { timedOut = true; break; }
  const s = await snap();
  if (s.finished) { await flush('finished'); break; }
  // a speech card needs a microphone, which a headless browser does not have; the card offers its
  // own skip for exactly this case, so take it and keep walking.
  const skippedMic = await pg.evaluate(() => {
    const b = document.querySelector('#tw-wskip, .tw-skip, [id$="wskip"]');
    if (!b || b.hidden || !b.getBoundingClientRect().width) return false;
    b.click(); return true;
  });
  if (skippedMic) { steps++; await pg.waitForTimeout(350); continue; }
  // sampler: an order card is measured on every pass, whichever branch handles it, so a card the
  // driver advances without recognising still reports where its sentence sits while the track fills.
  // sampler: measures whichever order card family this player renders, on every pass, so the card
  // that actually reaches a grade 6 child is the card that gets measured.
  // sampler: reports whatever the order card calls itself in this player, with geometry, so the
  // measurement is of the card a child sees rather than of the card I expect.
  // sampler: reports the order card as this player builds it - any container holding the chips -
  // with geometry, so the measurement is of the card a child sees rather than the card I expect.
  // sampler: one dump of the card markup the first time a screen carries enough buttons to be an
  // order card, so the class names come from the player rather than from my expectations.
  // sampler: the order card's own classes, re-queried on every pass (a held reference goes stale
  // across the player's re-render), with the track's height at whatever fill it is in now.
  const sample = await pg.evaluate(() => {
    const track = document.querySelector('.tw-track');
    if (!track || !track.getBoundingClientRect().width) return null;
    const card = document.querySelector('.tw-card');
    const word = card ? card.querySelector('.tw-word') : null;
    const cr = card.getBoundingClientRect(), tr = track.getBoundingClientRect();
    const wr = word ? word.getBoundingClientRect() : null;
    return {placed: document.querySelectorAll('.tw-track .tw-w').length,
      bankLeft: document.querySelectorAll('.tw-bank .tw-w').length,
      cardTop: Math.round(cr.top), cardBottom: Math.round(cr.bottom), cardH: Math.round(cr.height),
      trackTop: Math.round(tr.top), trackH: Math.round(tr.height),
      trackScroll: Math.round(track.scrollHeight), trackClient: Math.round(track.clientHeight),
      trackOverflow: getComputedStyle(track).overflowY,
      cardScrollTop: Math.round(card.scrollTop), cardClientH: Math.round(card.clientHeight), cardScrollH: Math.round(card.scrollHeight),
      bankH: Math.round((document.querySelector('.tw-bank')||{getBoundingClientRect:()=>({height:0})}).getBoundingClientRect().height),
      feedback: (()=>{const f=document.querySelector('.tw-fb');return f?f.textContent.trim().slice(0,40):null})(),
      taskId: (()=>{const t=document.querySelector('[data-task-id],[data-task]');return t?t.getAttribute('data-task-id')||t.getAttribute('data-task'):null})(),
      checkVisible: (()=>{const b=[...document.querySelectorAll('button')].find(x=>/تحقق/.test(x.textContent||''));if(!b)return null;const r=b.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom)};})(),
      wordTop: wr ? Math.round(wr.top) : null, wordBottom: wr ? Math.round(wr.bottom) : null, viewH: innerHeight};
  });
  if (sample) console.error('SAMPLE ' + JSON.stringify(sample));
  if (sample && sample.placed >= 13 && !globalThis.__shot) { globalThis.__shot = 1; await pg.screenshot({path: `/downloads/order-full-${size}.png`}); }
  if (sample && sample.placed >= 3 && sample.placed <= 5 && !globalThis.__shotMid) { globalThis.__shotMid = 1; await pg.screenshot({path: `/downloads/order-mid-${size}.png`}); }
  if (sample && sample.placed === 0 && sample.bankLeft > 0 && !globalThis.__shotFresh) { globalThis.__shotFresh = 1; await pg.screenshot({path: `/downloads/order-fresh-${size}.png`}); }
  const onWriteCard = await pg.evaluate(() => !!document.querySelector('.c4-field'));
  if (onWriteCard) {
    const w = await pg.evaluate(() => {
      const f = document.querySelector('.c4-field');
      const card = f ? f.closest('.c4') : null;
      const word = document.querySelector('.c4-word');
      return {field: !!f, cls: card ? card.className : '', word: word ? word.textContent.trim().slice(0, 60) : '',
        input: f ? !!f.querySelector('input') : false};
    });
    console.error('WRITECARD ' + JSON.stringify(w));
  }
  if (process.env.WORD_STOP && s.words.toLowerCase().includes(process.env.WORD_STOP.toLowerCase()) && (!process.env.WORD_STOP_WRITE || onWriteCard)) {
    const fit = await pg.evaluate(() => {
      const card = document.querySelector('.c4');
      const w = card ? card.querySelector('.c4-word') : null;
      if (!card || !w) return null;
      const r = card.getBoundingClientRect(), wr = w.getBoundingClientRect();
      return {cardTop: Math.round(r.top), cardBottom: Math.round(r.bottom), cardH: Math.round(r.height),
        scrollH: card.scrollHeight, clientH: card.clientHeight,
        overflow: card.scrollHeight > card.clientHeight + 1,
        fontPx: Math.round(parseFloat(getComputedStyle(w).fontSize)),
        wordTop: Math.round(wr.top), wordBottom: Math.round(wr.bottom), viewH: innerHeight,
        clamp: w.classList.contains('c4-clamp'), text: w.textContent.trim().slice(0, 60)};
    });
    console.error('WORDFIT ' + JSON.stringify(fit));
    await pg.screenshot({path: `/downloads/writefit-${lesson}-${size}.png`});
    stoppedAt = 'word stop: ' + s.words.slice(0, 40);
    await flush('word-stop');
    break;
  }
  sameKey = s.key === lastKey ? sameKey + 1 : 0;
  if (sameKey >= 2) {
    // a card that will not move and offers the app's own skip: take it, with a real click,
    // because a synthetic click on a fixed-position control does not always land.
    const hadSkip = await pg.evaluate(() => { const b = document.querySelector('#tw-skip'); return !!b && b.getBoundingClientRect().width > 0; });
    if (hadSkip) {
      try { await pg.locator('#tw-skip').first().click({timeout: 2500}); skipped++; sameKey = 0; steps++; await pg.waitForTimeout(700); continue; } catch {}
    }
  }
  if (process.env.FORCE === '1' && sameKey >= 3) {
    // a card that will not move: try its options in turn, the way a child would
    const tried = await pg.evaluate(n => {
      const o = [...document.querySelectorAll('.c4-opt')].filter(e => e.getBoundingClientRect().width > 0);
      if (!o.length) return false;
      o[n % o.length].click();
      return true;
    }, optTry++);
    if (tried) { sameKey = 0; steps++; await pg.waitForTimeout(800); continue; }
  }
  if (s.key !== lastKey) {
    await flush('card-change');
    const spokenNow = await pg.evaluate(() => (window.__spoken || []).length);
    cur = {key: s.key, card: s.card, words: s.words, playStart: s.plays, plays: 0, at: steps,
      voiceStart: voice.length, ttsStart: tts.length, order: stages.length,
      spokenStart: spokenNow};
    lastKey = s.key;
    console.error(`step ${steps} card=${s.card} words="${s.words}"`);
    await pg.waitForTimeout(700);   // let the stage line and the take fire on their own
    steps++;
    continue;
  }
  // a write card needs its answer before any control will move
  // do not gate the fill on what the snapshot saw: on a touch layout the field can be present
  // and still be missed by the visibility check, and then the check button stays disabled forever.
  const emptyField = await pg.evaluate(() => {
    const i = document.querySelector('.c4-field input, .c4-field textarea');
    return !!i && !i.value;
  });
  if (emptyField || (s.input && !s.input.val)) {
    const answer = s.words.split('|')[0] || await pg.evaluate(() => (document.querySelector('.c4-word') || {}).textContent || '');
    // type it the way a child does: setting .value from script does not reach the app's own
    // input handling on every card, which is why the phone walk sat on the write card.
    let filled = false;
    try {
      const box = pg.locator('.c4-field input:visible, .c4-field textarea:visible, .c4-field input, .c4-field textarea').first();
      // tapping the field first re-renders the card and the element goes stale; fill alone is what
      // worked when the same card was answered by hand.
      await box.fill('', {timeout: 2500});
      // type through the keyboard once the field has focus: a covered field rejects fill on touch
      await pg.keyboard.type(answer, {delay: 15});
      const got = await box.inputValue().catch(() => '');
      if (!got) { await box.type(answer, {delay: 15}); }
      filled = true;
    } catch (e) {
      filled = await pg.evaluate(a => {
        const i = [...document.querySelectorAll('input[type=text], input:not([type]), textarea')].filter(e => e.getBoundingClientRect().width > 0)[0];
        if (!i || !a) return false;
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value');
        i.focus();
        if (setter) setter.set.call(i, a); else i.value = a;
        i.dispatchEvent(new Event('input', {bubbles: true}));
        i.dispatchEvent(new Event('change', {bubbles: true}));
        return true;
      }, answer);
    }
    if (filled) { steps++; await pg.waitForTimeout(400); continue; }
  }

  // a sentence-order card: measure it before anything else, because fitting the viewport is
  // what a child needs and it is the one card shape that can grow without bound.
  const orderCard = await pg.evaluate(async () => {
    // measure only after layout settles: a card caught mid-render reports a height it never had,
    // which is exactly how a false overflow flag gets raised. Wait for two frames, then require
    // the height to be unchanged across two more before trusting it.
    const wait = () => new Promise(r => requestAnimationFrame(() => r()));
    const h = el => Math.round(el.getBoundingClientRect().height);
    const bank0 = document.querySelector('.tw-bank');
    if (bank0) {
      let a = 0, b = -1, tries = 0;
      const el = document.querySelector('.tw-card') || bank0;
      while (a !== b && tries < 12) { a = h(el); await wait(); await wait(); b = h(el); tries++; }
    }
    const bank = document.querySelector('.tw-bank');
    if (!bank || !bank.getBoundingClientRect().width) return null;
    const card = document.querySelector('.tw-card') || bank.closest('div');
    const r = card.getBoundingClientRect();
    const mainEl = document.querySelector('#main');
    // the bank holds the words still to place; the track holds the ones already placed. Counting
    // both reads as every word twice, which is a measurement fault, not a card fault.
    return {words: [...document.querySelectorAll('.tw-bank .tw-w')].map(b => b.textContent.trim()),
      placed: document.querySelectorAll('.tw-track .tw-w').length,
      rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
      cardScrollH: card.scrollHeight, mainScrollH: mainEl ? mainEl.scrollHeight : 0,
      wordTop: (()=>{const w=card.querySelector('.tw-word');return w?Math.round(w.getBoundingClientRect().top):null})(),
      rowTop: (()=>{const r=card.querySelector('.tw-row');return r?Math.round(r.getBoundingClientRect().top):null})(),
      rowScroll: (()=>{const r=card.querySelector('.tw-row');return r?Math.round(r.scrollHeight):null})(),
      viewH: innerHeight, docScrollH: document.documentElement.scrollHeight,
      mainOverflow: mainEl ? getComputedStyle(mainEl).overflowY : '',
      bodyOverflow: getComputedStyle(document.body).overflowY};
  });
  if (orderCard) {
    orderCards.push(orderCard);
    console.error('ORDER ' + JSON.stringify(orderCard));
    await pg.screenshot({path: `/downloads/order-${lesson}-${size}-${orderCards.length}.png`});
    // place the chips in the sentence's own order. The card hands them as a rotation of the
    // sentence, so the order starts at the word that begins it - the capitalised one - and runs on.
    await pg.evaluate(m => { window.__answers = m; }, lessonAnswers);
    const placed = await pg.evaluate(() => {
      const chips = [...document.querySelectorAll('.tw-bank .tw-w')];
      if (!chips.length) return null;
      const texts = chips.map(c => c.textContent.trim());
      // the sentence the card asks for, when the card prints it: a two-sentence card defeats the
      // capital-letter guess, so order the chips to match the printed sentence first.
      const word = document.querySelector('.tw-card .tw-word');
      const printed = (word ? word.textContent : '').trim().split(/\s+/)
        .map(w => w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '')).filter(Boolean);
      const order = [];
      if (printed.length === texts.length) {
        const left = texts.map((t, i) => i);
        for (const p of printed) {
          const at = left.findIndex(i => texts[i].toLowerCase() === p.toLowerCase());
          if (at < 0) { order.length = 0; break; }
          order.push(chips[left[at]]); left.splice(at, 1);
        }
      }
      if (!order.length) {
        // the card prints no English sentence: take the order the lesson itself expects, matched by
        // the set of words on the card, before falling back to a guess from capital letters.
        const answers = window.__answers || {};
        // the key must be built the same way the payload keys were: punctuation inside a word
        // becomes a space, so "high-quality" and "high quality" are the same key. Using the raw
        // chip text here silently missed every card with a hyphen, an apostrophe or a comma.
        const key = v => String(v || '').trim().split(/\s+/).map(w => w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '').toLowerCase()).filter(Boolean).sort().join(' ');
        const k = key(texts.join(' '));
        const want = answers[k];
        if (want && want.length === texts.length) {
          const left = texts.map((t, i) => i);
          for (const p of want) {
            const at = left.findIndex(i => texts[i].toLowerCase() === p.toLowerCase());
            if (at < 0) { order.length = 0; break; }
            order.push(chips[left[at]]); left.splice(at, 1);
          }
        }
      }
      if (!order.length) {
        let start = texts.findIndex(t => /^[A-Z]/.test(t));
        if (start < 0) start = 0;
        for (let i = 0; i < texts.length; i++) order.push(chips[(start + i) % chips.length]);
      }
      // place the words one at a time, re-reading the bank between clicks: the card disables a chip
      // once it is placed and re-renders, so a batch of clicks on cached elements places nothing.
      const want = order.map(c => c.textContent.trim());
      return {order: want, chips: chips.length};
    });
    if (placed && placed.order && placed.order.length) {
      for (const word of placed.order) {
        const hit = await pg.evaluate(w => {
          const norm = v => String(v || '').toLowerCase().replace(/[^\p{L}\p{N}']+/gu, '');
          const chip = [...document.querySelectorAll('.tw-bank .tw-w')]
            .find(c => !c.disabled && norm(c.textContent) === norm(w));
          if (!chip) return false;
          chip.click(); return true;
        }, word);
        if (!hit) console.error('PLACE-MISS ' + JSON.stringify(word));
        await pg.waitForTimeout(140);
      }
    }
    if (placed) {
      // say which order was used and what the card said back, so a rejected card can be attributed
      // to the walker's placement or to the card itself without guessing.
      console.error('PLACED ' + JSON.stringify(placed));
      await pg.waitForTimeout(300);
      // the card only lets the check fire when every word is placed, so a skipped chip cannot pass a
      // card - but say it out loud rather than assume it, and fail the walk if it ever happens.
      const ready = await pg.evaluate(() => { const b = document.querySelector('#tw-ord'); return !!b && !b.disabled; });
      if (!ready) { orderIncomplete++; console.error('ORDER-INCOMPLETE placed=' + placed.order.length); }
      try { await pg.locator('#tw-ord').first().click({timeout: 2500}); } catch {}
      await pg.waitForTimeout(900);
      const fb = await pg.evaluate(() => { const f = document.querySelector('.tw-fb'); return f ? f.textContent.trim().slice(0, 50) : null; });
      if (fb) console.error('ORD-FB ' + JSON.stringify(fb));
      orderSolved++;
      steps++;
      continue;
    }
    if (process.env.ORDER_STOP && orderCard.words.join(' ').toLowerCase().includes(process.env.ORDER_STOP)) {
      stoppedAt = 'order card target reached';
      await flush('order-target');
      break;
    }
  }

  // an options card: answer it from what the card itself shows or says, never by guessing.
  // The gloss is printed on the card, and the take table maps each option to its Arabic meaning,
  // so the right option is the one whose meaning is the gloss. With no gloss, the spoken word is
  // in the speaker's audio path, and the option whose data-opt matches that slug is the answer.
  // a listening card publishes the spoken word behind its own reading alternative: open it,
  // read the word, and pick that option. The card says it; nothing is guessed.
  const readingWord = await pg.evaluate(() => {
    const btn = document.querySelector('#tw-reading');
    const out = document.querySelector('#tw-reading-text');
    if (!btn || !out) return '';
    try { btn.click(); } catch {}
    return (out.textContent || '').trim();
  });
  if (readingWord) {
    const picked = await pg.evaluate(w => {
      const k = v => String(v || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
      const hit = [...document.querySelectorAll('.c4-opt, .tw-opt')].filter(o => o.getBoundingClientRect().width > 0)
        .find(o => k(o.getAttribute('data-opt') || o.textContent) === k(w));
      if (hit) { hit.click(); return true; }
      return false;
    }, readingWord);
    if (picked) { answers.set('reading', (answers.get('reading') || 0) + 1); steps++; await pg.waitForTimeout(700); continue; }
  }

  const answered = await pg.evaluate(() => {
    const vis = e => { const r = e.getBoundingClientRect(); return !!r.width && !!r.height; };
    const opts = [...document.querySelectorAll('.c4-opt, .tw-opt')].filter(vis);
    if (!opts.length) return null;
    const norm = s => String(s || '').replace(/[\s.،,؛:!?]+$/, '').trim();
    const gloss = norm(document.querySelector('.c4-gloss') ? document.querySelector('.c4-gloss').textContent : '');
    const take = w => { try { return typeof leoWordTake === 'function' ? leoWordTake(w) : null; } catch (e) { return null; } };
    if (gloss) {
      const hit = opts.find(o => {
        const t = take((o.textContent || '').trim());
        if (!t || !t.text) return false;
        const parts = String(t.text).split('، معناها ');
        return parts.length > 1 && norm(parts[1]) === gloss;
      });
      if (hit) { hit.click(); return {by: 'gloss', word: hit.getAttribute('data-opt') || (hit.textContent || '').trim()}; }
    }
    // what the page just spoke is the strongest readable answer: if the last take played is one
    // of the options, that option is the word the card is asking about.
    // the option text is the card's own label ("Hello!"), the take file is a slug ("hello.mp3"),
    // so both sides are reduced to letters and digits before they are compared.
    const key = v => String(v || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
    const byKey = new Map(opts.map(o => [key(o.getAttribute('data-opt') || (o.textContent || '').trim()), o]));
    // a take file can carry a prefix the option does not ("gw-goodbye.wav" for the option
    // "goodbye"), so a spoken slug counts for an option when it ends with it or starts with it.
    const spoken = (window.__plays || []).slice().reverse().map(p => key(String(p.src || '').replace(/\.\w+$/, '')));
    for (const slug of spoken) {
      const hits = [...byKey.keys()].filter(k => k.length >= 3 && (slug === k || slug.endsWith(k) || slug.startsWith(k)));
      if (hits.length) {
        hits.sort((a, b) => b.length - a.length);
        byKey.get(hits[0]).click();
        return {by: 'spoken', word: hits[0], from: slug};
      }
    }
    const snd = document.querySelector('#tw-leo-bar-snd') || document.querySelector('.c4-snd');
    const audio = snd ? (snd.getAttribute('data-audio') || snd.getAttribute('src') || '') : '';
    const slug = String(audio).split('/').pop().replace(/\.\w+$/, '');
    if (slug) {
      const hit = opts.find(o => (o.getAttribute('data-opt') || '') === slug);
      if (hit) { hit.click(); return {by: 'audio', word: slug}; }
    }
    return {by: 'none', gloss, audio: String(audio),
      opts: opts.map(o => (o.getAttribute('data-opt') || (o.textContent || '').trim())),
      recent: (window.__plays || []).slice(-10).map(p => p.src)};
  });
  if (answered && answered.by !== 'none') {
    answers.set(answered.by, (answers.get(answered.by) || 0) + 1);
    steps++; await pg.waitForTimeout(700); continue;
  }
  if (answered && answered.by === 'none') {
    listenSkipped++;
    let left = false;
    try { await pg.locator('#tw-skip').first().click({timeout: 2000}); left = true; } catch {}
    if (!left && process.env.FORCE === '1') {
      // reaching a later screen for a layout measurement, not judging this card: press on.
      try { await pg.locator('.c4-opt').first().click({timeout: 2000}); } catch {}
      steps++; await pg.waitForTimeout(700); continue;
    }
    if (!left) { stoppedAt = 'options card with no readable answer (gloss="' + answered.gloss + '" opts=' + JSON.stringify(answered.opts) + ' recent=' + JSON.stringify(answered.recent) + ')'; await flush('unanswerable'); break; }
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
  if (process.env.DEBUG_STUCK === '1' && sameKey >= 1) {
    const st = await pg.evaluate(() => {
      const c = document.querySelector('#tw-check');
      return {inputs: [...document.querySelectorAll('input, textarea')].map(e => {
          const r = e.getBoundingClientRect();
          return {cls: (e.className || '').toString().slice(0, 24), type: e.type, val: e.value,
            box: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], disabled: e.disabled};
        }),
        check: c ? [Math.round(c.getBoundingClientRect().x), Math.round(c.getBoundingClientRect().y), c.disabled] : null,
        word: document.querySelector('.c4-word') ? document.querySelector('.c4-word').textContent.trim().slice(0, 20) : ''};
    });
    console.error('STUCK ' + JSON.stringify(st) + ' tried=' + JSON.stringify(list.map(c => c.id || c.t).slice(0, 6)));
  }
  if (!moved) { await pg.waitForTimeout(400); }
  steps++;
}

await flush('end');
const plays = await pg.evaluate(() => window.__plays);
const filePlays = plays.filter(p => p.kind === 'file');
const blobPlays = plays.filter(p => p.kind === 'blob');
const nonePlays = plays.filter(p => p.kind === 'none');
// A play() that the browser refuses because the page has not been clicked yet is the harness's own
// autoplay policy, not a missing sound: the file was fetched and the element was ready. Those are
// counted apart and never fail the walk; only a real fetch/decoder failure does.
const refused = plays.filter(p => p.ok === false && /NotAllowedError|didn't interact/i.test(String(p.err || '')));
const blocked = plays.filter(p => p.ok === false && !refused.includes(p));
const silentStages = stages.filter(s => s.plays === 0 && !s.spoken);
const silent = silentStages.map(s => `${s.card}:${s.words}`.slice(0, 40));
// a stage with no sound is only a fault when the card asked for a line and got nothing back
const silentDetail = silentStages.map(s => ({screen: s.order + 1, card: s.card, text: (s.words || '').slice(0, 60),
  askedVoice: s.voice || 0, askedRoute: s.tts || 0, deviceVoice: s.spoken || 0, voiceLines: s.voiceLines || [], ttsLines: s.ttsLines || []}));
const finished = (await snap()).finished;

await pg.screenshot({path: `/downloads/walk-${lesson}-${size}.png`});

const res = {
  lesson, size, finished, timedOut, steps, probes, skipped,
  listenSkipped, stoppedAt, orderSolved, orderIncomplete, orderCards, answers: [...answers.entries()].map(([k,v]) => k + ':' + v).join(' '),
  deviceVoiceStages: stages.filter(s => !s.plays && s.spoken).length,
  stages: stages.length, silentStages: silent.slice(0, 8), silentCount: silent.length, silentDetail,
  plays: plays.length, filePlays: filePlays.length, blobPlays: blobPlays.length, nonePlays: nonePlays.length,
  blocked: blocked.length, blockedWhy: blocked.slice(0, 6).map(p => (p.src || '(no src)') + ' :: ' + String(p.err || 'no error text')), autoplayRefused: refused.length, autoplayRefusedFiles: [...new Set(refused.map(p => p.src || '(no src)'))].slice(0, 8), blockedFiles: [...new Set(blocked.map(p => p.src || '(no src)'))].slice(0, 8), ttsCalls: tts.length,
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
if (orderIncomplete) fails.push(`order cards finished with a word missing ${orderIncomplete}`);
if (tts.length) fails.push(`/api/tts calls ${tts.length}`);
if (res.voiceRoute) fails.push(`${res.voiceRoute} voice lookups fell through to the route`);

console.log(JSON.stringify({...res, fails}, null, 1));
await br.close();
if (fails.length) { console.error('WALK FAIL: ' + fails.join('; ')); process.exit(1); }
console.error('WALK PASS');
