import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);
const {server,port}=await start(fake);
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:390,height:844}});
await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1&identity=1&lesson=u1l1`);
await page.waitForSelector('.tw-card',{timeout:20000});
await page.waitForTimeout(1200);
const dump=await page.evaluate(()=>{
  const out:string[]=[];
  document.querySelectorAll('.tw-card *').forEach((n:any)=>{
    const t=(n.textContent||'').trim();
    if(!t||t.length>160)return;
    if(n.children.length)return;
    out.push((n.className||n.tagName)+' :: '+t);
  });
  const bar=document.querySelector('.tw-leo-bar');
  return {card:out,bar:bar?bar.textContent:''};
});
console.log(JSON.stringify(dump,null,1));
server.close();await browser.close();
