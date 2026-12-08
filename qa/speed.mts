import {chromium} from 'playwright';
const base = process.env.QA_BASE || 'https://pixa-world.vercel.app';
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const t0 = Date.now();
const slow: string[] = [];
pg.on('requestfinished', async (r) => {
  try { const t = await r.timing(); const d = t.responseEnd; if (d > 250) slow.push(`${Math.round(d)}ms ${r.method()} ${r.url().replace(base, '')}`); } catch {}
});
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded', timeout: 60000});
const dom = Date.now() - t0;
await pg.waitForFunction(() => /اختار بطل|اسم البطل|المستوى|قاعة/.test(document.body.innerText), null, {timeout: 40000}).catch(() => {});
const hero = Date.now() - t0;
const marks = await pg.evaluate(`(() => performance.getEntriesByType('navigation').map((n) => ({ttfb: Math.round(n.responseStart), dom: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd)}))[0] || {})()`);
console.log('TIMING dom_ms=' + dom + ' hero_ms=' + hero + ' nav=' + JSON.stringify(marks));
console.log('SLOW:\n' + slow.slice(0, 12).join('\n'));
await br.close();
