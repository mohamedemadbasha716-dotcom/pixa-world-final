import {chromium} from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({viewport:{width:1280,height:720}, reducedMotion:'reduce'})).newPage();
await p.goto('http://127.0.0.1:3112/api/g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f/play?practice=1&map=6&identity=1&lesson=g6u6l1',{waitUntil:'domcontentloaded',timeout:120000});
await p.waitForTimeout(2500);
for (let i=0;i<90;i++){
  const info = await p.evaluate(() => {
    const cards=[...document.querySelectorAll('[class*="card"],.tw-card,.activity')].filter(e=>e.getBoundingClientRect().width);
    for (const c of cards){
      const btns=c.querySelectorAll('button');
      if (btns.length>=5) return {hit:true, cls:c.className, n:btns.length, html:c.innerHTML.slice(0,420)};
    }
    return {hit:false};
  });
  if (info.hit) { console.log('CARD', JSON.stringify(info).slice(0,900)); break; }
  const clicked = await p.evaluate(() => {
    const pick = document.querySelector('#tw-go, .tw-go, #tw-check, .tw-check, button.primary, #tw-snd, .tw-opt, button');
    if (!pick) return false;
    pick.click(); return true;
  });
  await p.waitForTimeout(600);
  if (!clicked) break;
}
await b.close();
