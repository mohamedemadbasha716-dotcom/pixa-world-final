import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const {server,port}=await start(makeFake(true));
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1440,height:900}});
await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1&identity=1&lesson=u1l1`);
await page.waitForSelector('.tw-card',{timeout:20000});
await page.waitForTimeout(1200);
const info=await page.evaluate(()=>{
  const g=document.querySelector('.tw-game') as any;const tw=document.querySelector('.tw') as any;
  const kids=[...tw.children].map((c:any)=>{const r=c.getBoundingClientRect();return {cls:c.className,h:Math.round(r.height),y:Math.round(r.y)}});
  const gk=[...g.children].map((c:any)=>{const r=c.getBoundingClientRect();return {cls:c.className,h:Math.round(r.height),y:Math.round(r.y)}});
  return {tw:{y:Math.round(tw.getBoundingClientRect().y),h:Math.round(tw.getBoundingClientRect().height)},kids,gk};
});
console.log(JSON.stringify(info,null,1));
server.close();await browser.close();
