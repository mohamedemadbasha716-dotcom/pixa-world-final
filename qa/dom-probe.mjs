import {chromium} from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({viewport:{width:1280,height:720}})).newPage();
await p.goto('http://127.0.0.1:3112/api/g6demo-t4wq8mz3vk7rn2yb9h5c1dxpls6ae0f/play?practice=1&map=6&identity=1&lesson=g6u6l1',{waitUntil:'domcontentloaded',timeout:120000});
await p.waitForTimeout(3000);
const out = await p.evaluate(() => {
  const q = s => document.querySelectorAll(s).length;
  const main = document.querySelector('#main') || document.body;
  return {wordBank:q('.word-bank'), twBank:q('.tw-bank'), activity:q('.activity'), lessonPanel:q('.lesson-panel'),
    sentenceTrack:q('.sentence-track'), twCard:q('.tw-card'), mainClass: main.className,
    bodyClass: document.body.className, firstCard: (document.querySelector('.activity')||{}).className,
    html: main.innerHTML.slice(0,300)};
});
console.log(JSON.stringify(out).slice(0,900));
await b.close();
