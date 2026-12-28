import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);
const {server,port}=await start(fake);
const browser=await chromium.launch();
for(const [w,h,tag] of [[1440,900,'1440x900'],[1920,1080,'1920x1080'],[1440,700,'1440x700']] as any){
  const page=await browser.newPage({viewport:{width:w,height:h}});
  await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1&identity=1&lesson=u1l1`);
  await page.waitForSelector('.tw-card',{timeout:20000});
  await page.waitForTimeout(1500);
  const box=await page.evaluate(()=>{const c=document.querySelector('.tw-card') as any;const r=c.getBoundingClientRect();const bg=document.querySelector('.tw-bg') as any;const br=bg?bg.getBoundingClientRect():null;return {card:{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)},bg:br?{x:Math.round(br.x),y:Math.round(br.y),w:Math.round(br.width),h:Math.round(br.height)}:null,vp:{w:innerWidth,h:innerHeight}}});
  console.log(tag,JSON.stringify(box));
  await page.screenshot({path:`/downloads/card-${tag}.png`});
  await page.close();
}
server.close();await browser.close();
