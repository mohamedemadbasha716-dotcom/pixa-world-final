// Card-level layout harness: one page, the real stylesheet, the hardest card state.
// Usage: BASE=http://127.0.0.1:3112 node qa/card-harness.mjs [order|write|choose|say|all]
import {chromium} from 'playwright';

const BASE = process.env.BASE || 'http://127.0.0.1:3112';
const DEMO = process.env.DEMO || 'g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f';
const LESSON = process.env.LESSON || 'g6u6l1';
const only = process.argv[2] || 'all';

const SENTENCE = 'The solar robot which has wheels is a cool gadget for the whole class';
const GLOSS = 'الروبوت الشمسي اللي عنده عجلات هو جهاز صغير جميل جدًا لكل الفصل والمدرسة';
const CHIPS = SENTENCE.split(' ');
const WORD = 'determination';
const WORD_GLOSS = 'عزيمة / إصرار';

const cards = {
  order: `<div class="tw-card"><span class="tw-badge">رتّب الجملة</span>`
    + `<div class="tw-word long" lang="en" dir="ltr">${SENTENCE}</div>`
    + `<div class="tw-ar" dir="rtl">${GLOSS}</div>`
    + `<button class="tw-snd" aria-label="اسمع">▶</button>`
    + `<div class="tw-track">${CHIPS.slice(0, 14).map(c => `<button class="tw-w placed">${c}</button>`).join('')}</div>`
    + `<div class="tw-bank">${CHIPS.slice(0, 8).map(c => `<button class="tw-w">${c}</button>`).join('')}</div>`
    + `<button class="tw-go" id="tw-go">تحقق ✓</button></div>`,
  write: `<div class="tw-card"><span class="tw-badge">اكتب الكلمة</span>`
    + `<div class="tw-word" lang="en" dir="ltr">${WORD}</div>`
    + `<div class="tw-ar" dir="rtl">${WORD_GLOSS}</div>`
    + `<button class="tw-snd" aria-label="اسمع">▶</button>`
    + `<input class="tw-input" placeholder="اكتب هنا">`
    + `<button class="tw-go" id="tw-go">تحقق ✓</button></div>`,
  choose: `<div class="tw-card"><span class="tw-badge">اختار الإجابة</span>`
    + `<div class="tw-word" lang="en" dir="ltr">${WORD}</div>`
    + `<div class="tw-ar" dir="rtl">${WORD_GLOSS}</div>`
    + `<div class="tw-opts">${['determination', 'invention', 'gadgets'].map(o => `<button class="tw-opt">${o}</button>`).join('')}</div>`
    + `<button class="tw-go" id="tw-go">تحقق ✓</button></div>`,
  say: `<div class="tw-card"><span class="tw-badge">قول الكلمة بصوتك</span>`
    + `<div class="tw-word" lang="en" dir="ltr">${WORD}</div>`
    + `<div class="tw-ar" dir="rtl">${WORD_GLOSS}</div>`
    + `<button class="tw-snd" aria-label="اسمع">▶</button>`
    + `<button class="tw-mic" id="tw-mic">🎤</button>`
    + `<button class="tw-go" id="tw-wskip">تخطّي التدريب، من غير نقاط</button></div>`,
};

const browser = await chromium.launch();
let failures = 0;
for (const size of ['1280x720', '390x844']) {
  const [w, h] = size.split('x').map(Number);
  const ctx = await browser.newContext({viewport: {width: w, height: h}, reducedMotion: 'reduce'});
  const pg = await ctx.newPage();
  await pg.goto(`${BASE}/api/${DEMO}/play?practice=1&map=6&identity=1&lesson=${LESSON}`, {waitUntil: 'domcontentloaded', timeout: 120000});
  await pg.waitForTimeout(2500);
  for (const [type, html] of Object.entries(cards)) {
    if (only !== 'all' && only !== type) continue;
    const out = await pg.evaluate(async ({html}) => {
      // put the card where the player puts its own, so the page's own stage, header and spacing
      // apply exactly as they do for a child
      const existing = document.querySelector('.tw-card');
      // the stage that holds the player's own card; emptied so the harness card is the only one
      const host = (existing && existing.parentElement) || document.querySelector('#main') || document.body;
      host.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.innerHTML = html;
      const newCard = wrap.firstElementChild;
      host.appendChild(newCard);
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const card = newCard;
      const r = el => el ? el.getBoundingClientRect() : null;
      const cr = r(card);
      const track = card.querySelector('.tw-track'), bank = card.querySelector('.tw-bank');
      const btn = card.querySelector('#tw-go');
      const tr = r(track), br = r(bank), gr = r(btn);
      const inside = el => { const x = r(el); return x ? (x.top >= cr.top - 1 && x.bottom <= cr.bottom + 1 && x.left >= cr.left - 1 && x.right <= cr.right + 1) : null; };
      return {
        cardTop: Math.round(cr.top), cardBottom: Math.round(cr.bottom), viewH: innerHeight,
        cardOverflow: card.scrollHeight - card.clientHeight,
        track: track ? {h: Math.round(tr.height), scroll: track.scrollHeight, client: track.clientHeight, inside: inside(track)} : null,
        bank: bank ? {h: Math.round(br.height), scroll: bank.scrollHeight, client: bank.clientHeight, inside: inside(bank)} : null,
        button: btn ? {top: Math.round(gr.top), bottom: Math.round(gr.bottom), inside: inside(btn)} : null,
        overlapTrackBank: track && bank ? Math.round(br.top - tr.bottom) : null,
        overlapBankButton: bank && btn ? Math.round(gr.top - br.bottom) : null,
      };
    }, {html});
    const bad = [];
    if (out.cardTop < 0 || out.cardBottom > out.viewH) bad.push('card outside viewport');
    if (out.cardOverflow > 1) bad.push('card overflows by ' + out.cardOverflow);
    if (out.track && out.track.inside === false) bad.push('track outside card');
    if (out.bank && out.bank.inside === false) bad.push('bank outside card');
    if (out.button && out.button.inside === false) bad.push('button outside card');
    if (out.overlapTrackBank !== null && out.overlapTrackBank < 0) bad.push('bank overlaps track by ' + (-out.overlapTrackBank));
    if (out.overlapBankButton !== null && out.overlapBankButton < 0) bad.push('button overlaps bank by ' + (-out.overlapBankButton));
    if (bad.length) failures++;
    console.log(size, type, JSON.stringify(out), bad.length ? 'FAIL ' + bad.join('; ') : 'ok');
    await pg.screenshot({path: `/downloads/harness-${type}-${size}.png`});
  }
  await ctx.close();
}
await browser.close();
console.log(failures ? `HARNESS FAIL (${failures})` : 'HARNESS PASS');
process.exit(failures ? 1 : 0);
