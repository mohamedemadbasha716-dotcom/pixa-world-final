import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);const {server,port}=await start(fake);
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1440,height:900}});
page.on('console',m=>console.log('C',m.type(),m.text().slice(0,120)));
await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
await page.waitForSelector('[data-unit]');await page.click('[data-unit="1"]');
await page.waitForSelector('.tw');await page.waitForTimeout(800);
console.log('card1',await page.evaluate(()=>document.querySelector('.c4-word')?.textContent));
const t0=Date.now();
await page.evaluate(()=>{(document.querySelector('[data-card="word"] #tw-snd') as HTMLElement)?.click()});
for(let i=0;i<40;i++){await page.waitForTimeout(500);const w=await page.evaluate(()=>document.querySelector('.c4-word')?.textContent||document.querySelector('.c4-chip')?.textContent||'');if(w!=='Hello!'){console.log('advanced after',Date.now()-t0,'ms to',w);break}}
console.log('audio elems',await page.evaluate(()=>document.querySelectorAll('audio').length));
await browser.close();server.close();
