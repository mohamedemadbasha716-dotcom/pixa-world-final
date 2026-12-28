import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);const {server,port}=await start(fake);
const browser=await chromium.launch();
for(const [w,h,tag] of [[1440,900,'1440x900'],[1920,1080,'1920x1080'],[1440,700,'1440x700']] as [number,number,string][]){
 const page=await browser.newPage({viewport:{width:w,height:h}});
 await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
 await page.waitForSelector('[data-unit]');await page.click('[data-unit="1"]');
 await page.waitForSelector('.tw');await page.waitForTimeout(1200);
 await page.screenshot({path:`/downloads/c4-${tag}-1-word.png`});
 const m=await page.evaluate(()=>{const c=document.querySelector('.c4') as HTMLElement;const r=c.getBoundingClientRect();const b=document.querySelector('.c4-boy img') as HTMLImageElement;const br=b?b.getBoundingClientRect():null;return {card:[Math.round(r.width),Math.round(r.height),Math.round(r.top)],boy:br?[Math.round(br.width),Math.round(br.height)]:null,img:(b&&b.complete&&b.naturalWidth)||0}});
 console.log(tag,JSON.stringify(m));
 await page.evaluate(()=>{(document.querySelector('[data-card="word"] #tw-snd') as HTMLElement)?.click()});
 const okWrite=await page.waitForSelector('[data-card="write"]',{timeout:12000}).then(()=>true).catch(()=>false);
 if(okWrite){await page.waitForTimeout(500);await page.screenshot({path:`/downloads/c4-${tag}-2-write.png`});
  const mm=await page.evaluate(()=>[...document.querySelectorAll('.c4')].map(c=>{const r=c.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height),Math.round(r.top),Math.round(r.bottom)]}));
  console.log(tag,'pair',JSON.stringify(mm))}
 else console.log(tag,'write card did not open');
 await page.close();
}
await browser.close();server.close();
