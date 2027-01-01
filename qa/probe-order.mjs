// Measure the order card's layout on the served stylesheet: real card markup, synthetic content.
import {chromium} from 'playwright';
const BASE = process.env.BASE || 'http://127.0.0.1:3112';
const DEMO = process.env.DEMO || 'g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f';
const LESSON = process.env.LESSON || 'g6u12l1';
const SENT = 'Dust gathered on its steps and most people had forgotten it was even there';
const CHIPS = SENT.split(' ');
const browser = await chromium.launch();
for (const size of ['1280x720', '390x844']) {
  const [w, h] = size.split('x').map(Number);
  const ctx = await browser.newContext({viewport: {width: w, height: h}, reducedMotion: 'reduce'});
  const pg = await ctx.newPage();
  await pg.goto(`${BASE}/api/${DEMO}/play?practice=1&map=6&identity=1&lesson=${LESSON}`, {waitUntil: 'domcontentloaded', timeout: 120000});
  await pg.waitForTimeout(2500);
  const out = await pg.evaluate(({chips}) => {
    const main = document.querySelector('#main') || document.body;
    const wrap = document.createElement('div');
    wrap.innerHTML = '<div class="tw-card"><span class="tw-badge">رتّب الجملة</span>'
      + '<div class="tw-word" lang="en" dir="ltr">' + chips.join(' ') + '</div>'
      + '<div class="tw-ar" dir="rtl">التراب اتجمع على سلالمها</div>'
      + '<div class="tw-row"><div class="tw-track">' + chips.map(c => '<button class="tw-w placed">' + c + '</button>').join('') + '</div>'
      + '<div class="tw-bank">' + chips.slice(0, 4).map(c => '<button class="tw-w">' + c + '</button>').join('') + '</div></div>'
      + '</div>';
    main.innerHTML=''; main.appendChild(wrap);
    return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => {
      const card = wrap.querySelector('.tw-card');
      const word = card.querySelector('.tw-word');
      const row = card.querySelector('.tw-row');
      const cr = card.getBoundingClientRect(), wr = word.getBoundingClientRect();
      r({viewH: innerHeight, cardTop: Math.round(cr.top), cardBottom: Math.round(cr.bottom),
         wordTop: Math.round(wr.top), wordBottom: Math.round(wr.bottom),
         rowTop: Math.round(row.getBoundingClientRect().top), rowScrollH: Math.round(row.scrollHeight),
         rowClientH: Math.round(row.clientHeight), docScrollH: document.documentElement.scrollHeight});
    })));
  }, {chips: CHIPS});
  console.log(size, JSON.stringify(out));
  await pg.screenshot({path: `/downloads/order-probe-${size}.png`});
  await ctx.close();
}
await browser.close();
