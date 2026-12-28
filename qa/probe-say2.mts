import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);const {server,port}=await start(fake);
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1440,height:900}});
await page.addInitScript(()=>{const proto=(window as any).HTMLMediaElement.prototype;proto.play=function(){const el=this;setTimeout(()=>{try{el.dispatchEvent(new Event('ended'))}catch{}},60);return Promise.resolve()};proto.pause=function(){}});
await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
await page.waitForSelector('[data-unit]');await page.click('[data-unit="1"]');
const kind=()=>page.evaluate(()=>document.querySelector('.c4')?.getAttribute('data-card')||'?');
await page.waitForSelector('.c4');await page.waitForTimeout(500);
for(let step=0;step<6;step++){
  const k=await kind();console.log('step',step,'card',k);
  if(k==='word'){await page.evaluate(()=>{(document.querySelector('[data-card="word"] #tw-snd') as HTMLElement)?.click()})}
  else if(k==='write'){
    await page.evaluate(()=>{const i=document.querySelector('#tw-in') as HTMLInputElement;const s=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value')!.set!;s.call(i,'hello');i.dispatchEvent(new Event('input',{bubbles:true}))});
    await page.waitForTimeout(300);
    await page.evaluate(()=>{(document.querySelector('#tw-check') as HTMLElement)?.click()});
  }
  else if(k==='choose'){await page.evaluate(()=>{(document.querySelector('.c4-opt') as HTMLElement)?.click()})}
  else if(k==='say'){
    console.log('skip present',await page.evaluate(()=>!!document.querySelector('#tw-skip')));
    await page.evaluate(()=>{(document.querySelector('#tw-skip') as HTMLElement)?.click()});
    await page.waitForTimeout(1200);
    console.log('after skip card',await kind(),'body',(await page.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,220));
    break;
  }
  await page.waitForTimeout(1500);
}
await browser.close();server.close();
