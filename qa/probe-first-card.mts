// What a child sees and hears on the first card, with no tap at all.
import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);
const {server,port}=await start(fake);
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:390,height:844}});
await page.addInitScript(()=>{
  (window as any).__plays=[];
  const orig=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(this:HTMLMediaElement){
    const rec:any={src:(this.currentSrc||this.src||'').split('/').slice(-2).join('/'),at:Date.now()};
    (window as any).__plays.push(rec);
    const p=orig.apply(this,arguments as any);
    if(p&&p.catch)p.catch((e:any)=>{rec.rejected=String(e&&e.name||e)});
    return p;
  } as any;
});
page.on('pageerror',e=>console.log('PAGEERROR',String(e).slice(0,200)));
await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1&identity=1&lesson=u1l1`);
await page.waitForSelector('.tw',{timeout:20000});
await page.waitForTimeout(3000);
const info=await page.evaluate(()=>({
  badge:(document.querySelector('.tw-badge')||{}).textContent,
  bar:(document.querySelector('.tw-leo-bar')||{}).textContent,
  startButton:!!document.querySelector('#start'),
  intro:!!document.querySelector('.lesson-intro'),
  plays:(window as any).__plays,
}));
console.log(JSON.stringify(info,null,1));
await page.screenshot({path:'/downloads/first-card-phone.png'});
server.close();await browser.close();
