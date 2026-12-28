import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);const {server,port}=await start(fake);
const browser=await chromium.launch();
for(const [w,h,tag] of [[1440,900,'1440x900'],[1920,1080,'1920x1080'],[1440,700,'1440x700']] as [number,number,string][]){
 const page=await browser.newPage({viewport:{width:w,height:h}});
 await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
 await page.waitForSelector('[data-unit]');await page.click('[data-unit="1"]');
 await page.waitForSelector('.tw');await page.waitForTimeout(1100);
 await page.screenshot({path:`/downloads/c4-${tag}-1-word.png`});
 await page.evaluate(()=>{(document.querySelector('[data-card="word"] #tw-snd') as HTMLElement)?.click()});
 const ok=await page.waitForSelector('[data-card="write"]',{timeout:12000}).then(()=>true).catch(()=>false);
 if(ok){await page.waitForTimeout(450);await page.screenshot({path:`/downloads/c4-${tag}-2-write.png`})}
 console.log(tag,ok?'pair ok':'no pair');
 await page.close();
}
await browser.close();server.close();
