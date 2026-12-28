import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);const {server,port}=await start(fake);
const browser=await chromium.launch();
for(const [w,h,tag] of [[1440,900,'1440x900'],[1920,1080,'1920x1080'],[1440,700,'1440x700']] as [number,number,string][]){
 const page=await browser.newPage({viewport:{width:w,height:h}});
 await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
 await page.waitForSelector('[data-unit]');await page.click('[data-unit="1"]');
 await page.waitForSelector('.tw');await page.waitForTimeout(900);
 const shot=async(n:string)=>{await page.screenshot({path:`/downloads/c4-${tag}-${n}.png`})};
 const rect=async()=>page.evaluate(()=>{const c=document.querySelector('.c4') as HTMLElement|null;if(!c)return null;const r=c.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height),top:Math.round(r.top),left:Math.round(r.left)}});
 await shot('1-word');console.log(tag,'card1',JSON.stringify(await rect()));
 // advance to the writing card
 await page.evaluate(()=>{(document.querySelector('[data-card="word"] #tw-snd') as HTMLElement)?.click()});
 await page.waitForSelector('[data-card="write"]',{timeout:12000}).catch(()=>console.log(tag,'no write card'));
 await page.waitForTimeout(400);await shot('2-write');
 console.log(tag,'cards',JSON.stringify(await page.evaluate(()=>[...document.querySelectorAll('.c4')].map(c=>{const r=c.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height),Math.round(r.top),Math.round(r.bottom)]}))));
 // answer the write card, then the choosing card
 await page.evaluate(()=>{const i=document.querySelector('#tw-in') as HTMLInputElement;const s=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value')!.set!;s.call(i,'Hello!');i.dispatchEvent(new Event('input',{bubbles:true}))});
 await page.waitForTimeout(300);
 await page.evaluate(()=>{(document.querySelector('#tw-check') as HTMLElement)?.click()});
 await page.waitForSelector('[data-card="choose"]',{timeout:12000}).catch(()=>console.log(tag,'no choose card'));
 await page.waitForTimeout(500);await shot('3-choose');
 await page.evaluate(()=>{(document.querySelector('.c4-opt') as HTMLElement)?.click()});
 await page.waitForSelector('[data-card="say"]',{timeout:12000}).catch(()=>console.log(tag,'no say card'));
 await page.waitForTimeout(500);await shot('4-say');
 await page.close();
}
await browser.close();server.close();
