import {chromium} from 'playwright';
import {makeFake,start,stagesOf} from './iframe-harness.mts';
const fake=makeFake(true);
const {server,port}=await start(fake);
const browser=await chromium.launch();
const stages=stagesOf('u1l1').stages;
const same=(a:any,b:any)=>String(a??'').trim().toLowerCase()===String(b??'').trim().toLowerCase();
for(const [label,w,h] of [['desk',1440,900],['phone',390,844]] as const){
 const page=await browser.newPage({viewport:{width:w,height:h}});
 await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
 await page.waitForSelector('[data-unit]');
 await page.click('[data-unit="1"]');
 await page.waitForSelector('.tw');
 const seen:string[]=[];let si=0;
 for(let guard=0;guard<30;guard++){
  await page.waitForTimeout(500);
  const info=await page.evaluate(()=>({badge:document.querySelector('.tw-badge')?.textContent||'',word:document.querySelector('.tw-word,.wc-word')?.textContent||'',art:!!document.querySelector('.tw-art'),sw:!!document.querySelector('.tw-art .sw'),opts:[...document.querySelectorAll('.tw-opt')].map(b=>b.getAttribute('data-opt')),input:!!document.querySelector('#tw-in'),ph:(document.querySelector('#tw-in') as HTMLInputElement)?.placeholder||'',mic:!!document.querySelector('.tw-mic')}));
  const key=info.input?'write':info.opts.length?'choose':info.mic?'speak':'teach';
  if(!seen.includes(key)){seen.push(key);await page.screenshot({path:`/downloads/u1l1-${label}-${key}.png`});console.log(label,key,'badge:',info.badge,'| word:',info.word,'| art:',info.art,'swatch:',info.sw,'| ghost:',info.ph)}
  if(info.opts.length){
   const want=stages[si]?.expected??'';
   const pick=info.opts.find(o=>same(o,want))??info.opts[0];
   await page.evaluate((v)=>{const b=[...document.querySelectorAll('.tw-opt')].find(x=>x.getAttribute('data-opt')===v) as HTMLElement;b?.click()},pick);
   await page.waitForTimeout(900);si++;continue;
  }
  if(info.input){
   const want=stages[si]?.expected??'';
   await page.fill('#tw-in',String(want));await page.click('#tw-check');await page.waitForTimeout(800);si++;continue;
  }
  if(info.mic){break}
  if(await page.locator('#tw-next').count()){await page.click('#tw-next');continue}
  break;
 }
 await page.close();
}
server.close();await browser.close();
