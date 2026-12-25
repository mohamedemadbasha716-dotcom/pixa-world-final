import {chromium} from 'playwright';
import {makeFake,start} from './iframe-harness.mts';
const fake=makeFake(true);const {server,port}=await start(fake);
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
const page=await browser.newPage({viewport:{width:390,height:844}});
await page.addInitScript(()=>{
 const W=window as any;W.__audioEls=[];W.__tts=[];
 const OA=window.Audio;
 (window as any).Audio=function(this:any,src?:any){const a:any=new (OA as any)(src);a.__src=String(src||'');W.__audioEls.push(a);return a};
 const sp=window.speechSynthesis;
 if(sp){const sk=sp.speak.bind(sp);(sp as any).speak=(u:any)=>{W.__tts.push({text:u.text,lang:u.lang,badge:(document.querySelector('.tw-badge')||{}).textContent||''});return sk(u)}}
});
page.on('response',r=>{if(/\.mp3|\.wav/.test(r.url()))console.log('URL',r.status(),r.url().split('/').slice(-2).join('/'))});
page.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text().slice(0,180))});
const state=()=>page.evaluate(()=>{
 const W=window as any;
 return {
  badge:(document.querySelector('.tw-badge')||{}).textContent||'',
  bar:(document.querySelector('.tw-leo-bar')||{}).textContent||'',
  audio:W.__audioEls.map((a:any)=>({src:(a.__src||a.src||'').split('/').slice(-2).join('/'),paused:a.paused,ct:Math.round(a.currentTime*10)/10,dur:Math.round((a.duration||0)*10)/10,ended:a.ended,ready:a.readyState,err:a.error?a.error.code:null})),
  tts:W.__tts.splice(0),
 };
});
await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
await page.waitForSelector('[data-unit]');await page.click('[data-unit="1"]');await page.waitForSelector('.tw');
await page.waitForTimeout(4500);
console.log('AT_OPEN '+JSON.stringify(await state()));
console.log('BAR_HAS_BUTTON '+await page.evaluate(()=>!!document.querySelector('#tw-leo-snd')));
await page.evaluate(()=>{(document.querySelector('#tw-snd') as HTMLElement)?.click()});
await page.waitForTimeout(5000);
console.log('AFTER_SPEAKER '+JSON.stringify(await state()));
let reached=false;
for(let i=0;i<90;i++){
 const s=await page.evaluate(()=>({write:!!document.querySelector('#tw-in'),next:!!document.querySelector('#tw-next'),opt:!!document.querySelector('.tw-opt:not([disabled])'),skip:!!document.querySelector('#tw-skip'),mic:!!document.querySelector('.tw-mic')}));
 if(s.write){reached=true;break}
 if(s.next)await page.evaluate(()=>{(document.querySelector('#tw-next') as HTMLElement).click()});
 else if(s.opt)await page.evaluate((k:number)=>{const b=document.querySelectorAll('.tw-opt:not([disabled])');if(b.length)(b[k%b.length] as HTMLElement).click()},i);
 else if(s.skip)await page.evaluate(()=>{(document.querySelector('#tw-skip') as HTMLElement).click()});
 else if(s.mic)await page.evaluate(()=>{(document.querySelector('.tw-mic') as HTMLElement).click()});
 await page.waitForTimeout(320);
}
await page.waitForTimeout(3000);
console.log('REACHED_WRITE '+reached+' '+JSON.stringify(await state()));
if(reached){
 await page.evaluate(()=>{(document.querySelector('#tw-leo-snd') as HTMLElement)?.click()});
 await page.waitForTimeout(3000);
 console.log('AFTER_BAR_TAP '+JSON.stringify(await state()));
}
server.close();await browser.close();
