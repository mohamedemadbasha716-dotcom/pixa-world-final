import {chromium} from 'playwright';
const base = 'https://pixa-world.vercel.app';
const email = process.env.QA_EMAIL, password = process.env.QA_PASSWORD;
const br = await chromium.launch();
const ctx = await br.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
const pg = await ctx.newPage();
const hits = [];
pg.on('response', async r => { if (r.url().includes('/api/adventure/attempt')) { let b=''; try { b=(await r.text()).slice(0,200); } catch {} hits.push(r.status()+' '+b+' | req='+((r.request().postData()||'').slice(0,200))); } });
await pg.goto(base + '/login', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(1500);
await pg.locator('input[type=email]').fill(email);
await pg.locator('input[type=password]').fill(password);
await pg.getByRole('button', {name: /تسجيل دخول/}).first().click();
await pg.waitForTimeout(5000);
await pg.goto(base + '/language-adventure/chinese', {waitUntil: 'domcontentloaded', timeout: 60000});
await pg.waitForTimeout(4500);
if (await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).count()) {
  await pg.locator('input').first().fill('بطل التجربة');
  await pg.getByRole('button', {name: /البطل المستكشف/}).first().click().catch(()=>{});
  await pg.waitForTimeout(500);
  await pg.getByRole('button', {name: /ابدأ الخريطة الأولى/}).first().click({timeout:15000}).catch(()=>{});
}
await pg.waitForSelector('.lesson-path button', {timeout: 30000}).catch(()=>{});
if (!(await pg.locator('.word-practice, .french-alphabet').count())) { await pg.locator('.lesson-path button').first().click({timeout: 15000}).catch(()=>{}); }
await pg.waitForTimeout(2500);
const trail = [];
for (let step = 0; step < 10; step++) {
  const st = await pg.evaluate(`(() => { const w=document.querySelector('.word-practice'); const a=document.querySelector('.french-alphabet'); return w?('write|'+w.getAttribute('data-word-stage')+'|'+w.getAttribute('data-word-phase')):a?'alpha':'other:'+document.body.innerText.slice(0,60).replace(/\\s+/g,' '); })()`);
  trail.push(st);
  if (st.startsWith('write')) {
    const word = (await pg.locator('.word-presentation h2').first().textContent().catch(()=>'')||'').trim();
    const tiles = pg.locator('.alpha-tiles button'); const n = await tiles.count(); const labels=[];
    for (let k=0;k<n;k++) labels.push((await tiles.nth(k).textContent()||'').trim());
    for (const ch of Array.from(word)) { const i=labels.indexOf(ch); if(i>=0){ await tiles.nth(i).click().catch(()=>{}); labels[i]='__'; await pg.waitForTimeout(200);} }
    await pg.getByRole('button', {name: /تحقق من الكتابة/}).first().click().catch(()=>{});
    await pg.waitForTimeout(3500);
    const notice = await pg.evaluate(`(() => { const n=document.querySelector('[role=alert]'); return n?n.textContent.slice(0,120):''; })()`);
    trail.push('notice:'+notice);
    break;
  }
  const btn = pg.locator('.primary, .word-challenge button, .alphabet-challenge button').first();
  if (await btn.count()) { await btn.click({timeout:5000}).catch(()=>{}); }
  await pg.waitForTimeout(2500);
}
console.log('PROBE=' + JSON.stringify({trail, hits}, null, 1));
await br.close();
