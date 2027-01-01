import {chromium} from 'playwright';
const B='http://127.0.0.1:3112';
const U=`${B}/api/g5demo-p9x2wq7rt4ns6hv1dk8cm3jbae5yfgzu/play?practice=1&map=1&identity=1&lesson=g5u3l1`;
const br=await chromium.launch();const pg=await(await br.newContext({viewport:{width:1280,height:720}})).newPage();
await pg.goto(U,{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForSelector('#main',{timeout:60000});await pg.waitForTimeout(1500);
const d=await pg.evaluate(()=>{
  const scripts=[...document.querySelectorAll('script')].map(s=>s.textContent||'').join('\n');
  const i=scripts.indexOf('"tasks"');
  const has= i>=0;
  return {scriptLen:scripts.length, hasTasks:has, sample: has? scripts.slice(Math.max(0,i-80), i+200):'',
    globalKeys: Object.keys(window).filter(k=>/pixa|task|lesson/i.test(k)).slice(0,10)};
});
console.log(JSON.stringify(d,null,1));
await br.close();
