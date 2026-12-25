// A scripted walk of the first lesson, end to end, at both widths.
//
// Why this exists: the QA harness could not reach past the speech card, because a headless browser
// has no microphone and the card waits for one. That meant nothing could prove the lesson finishes -
// the same class of blind spot as a harness that answered 404 for the lesson's own art. The browser
// is now told it has no microphone, which is what a browser without one does, and the player must
// offer its own no-credit skip from there. If it does not, this fails rather than hanging.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {makeFake,start,stagesOf} from './iframe-harness.mts';
const LESSON='u1l1';
const results:string[]=[];const ok=(m:string)=>{results.push(m);console.log('PASS',m)};
const same=(a:unknown,b:unknown)=>String(a??'').trim().toLowerCase()===String(b??'').trim().toLowerCase();

async function walk(width:number,height:number,label:string){
 const fake=makeFake(true);
 const {server,port}=await start(fake);
 const browser=await chromium.launch();
 const page=await browser.newPage({viewport:{width,height}});
 // A browser with no microphone at all.
 await page.addInitScript(()=>{
  const md=(navigator as any).mediaDevices;
  if(md)md.getUserMedia=()=>Promise.reject(new Error('no microphone'));
 });
 const failed:any[]=[];page.on('response',r=>{if(r.status()>=400)failed.push(r.status()+' '+r.url().slice(-50))});
 await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
 await page.waitForSelector('[data-unit]');
 await page.click('[data-unit="1"]');
 await page.waitForSelector('.tw');

 const stages=stagesOf(LESSON).stages;
 let stageIndex=0;
 let cards=0;
 let lastSig='';let stuck=0;
 for(let guard=0;guard<400;guard++){
  if(await page.locator('.result').count())break;
  await page.waitForTimeout(60);
  const s=await page.evaluate(()=>({
   teach:!!document.querySelector('#tw-next'),
   write:!!document.querySelector('#tw-in'),
   tiles:(()=>{const t=document.querySelector('#tw-tiles');return t&&(t as HTMLElement).offsetParent!==null?document.querySelectorAll('.wc-tile').length:0})(),
   opts:[...document.querySelectorAll('.tw-opt')].map(b=>b.getAttribute('data-opt')),
   values:[...document.querySelectorAll('[data-value]')].map(b=>b.getAttribute('data-value')),
   mic:!!document.querySelector('.tw-mic'),
   skip:!!document.querySelector('#tw-skip'),
   play:document.querySelectorAll('.play-area button').length,
   words:[...document.querySelectorAll('[data-w]')].map(b=>(b.textContent||'').trim()),
  }));
  const sig=[s.teach,s.tiles,s.write,s.opts.join('|'),s.values.join('|'),s.mic,s.skip].join(',');
  if(sig===lastSig){stuck++;if(stuck>12){const html=await page.evaluate(()=>(document.querySelector('.tw')?.innerHTML||document.querySelector('main')?.innerHTML||'').replace(/<svg[\s\S]*?<\/svg>/g,'<svg/>').slice(0,700));throw new Error(`${label}: stuck on the same card: ${sig} :: ${html}`)}}else{stuck=0;lastSig=sig}
  const expected=String(stages[stageIndex]?.expected??'');
  if(s.teach){await page.evaluate(()=>{(document.querySelector('#tw-next') as HTMLElement)?.click()});cards++;continue}
  if(s.tiles){
   if(width<900){
    // the tile builder: press the word's own letters in order
    for(const ch of expected){
     await page.evaluate((c)=>{
      const b=[...document.querySelectorAll('.wc-tile')].find(x=>x.getAttribute('data-ch')===c&&!(x as HTMLButtonElement).disabled) as HTMLElement;
      if(b)b.click();
     },ch);
    }
    assert.equal((await page.textContent('#tw-track')||'').trim().toLowerCase(),expected.toLowerCase(),`${label}: the tiles built the wrong word`);
    await page.evaluate(()=>{(document.querySelector('#tw-tile-check') as HTMLElement)?.click()});
   }
   cards++;stageIndex++;await page.waitForTimeout(320);continue;
  }
  if(s.write){
   // The ghost text is the word, so the walk types what a child reads under their fingers.
   const typed=await page.evaluate(()=>{const i=document.querySelector('#tw-in') as HTMLInputElement;return i?i.placeholder:''});
   await page.evaluate((v)=>{
    const i=document.querySelector('#tw-in') as HTMLInputElement;
    if(i){i.value=String(v);i.dispatchEvent(new Event('input',{bubbles:true}))}
   },typed||expected);
   await page.evaluate(()=>{(document.querySelector('#tw-check') as HTMLElement)?.click()});
   cards++;stageIndex++;await page.waitForTimeout(320);continue;
  }
  if(s.opts.length){
   // Answer with the plan's expected value when it is one of the options; otherwise try them until
   // the card moves, which is what a child does. A wrong answer does not advance, by design.
   const order=s.opts.includes(expected)?[expected,...s.opts.filter(o=>o!==expected)]:s.opts;
   for(const pick of order){
    await page.evaluate((v)=>{const b=[...document.querySelectorAll('.tw-opt')].find(x=>x.getAttribute('data-opt')===v) as HTMLElement;b?.click()},pick);
    await page.waitForTimeout(420);
    const moved=await page.evaluate((sig)=>[...document.querySelectorAll('.tw-opt')].map(b=>b.getAttribute('data-opt')).join('|')!==sig,s.opts.join('|'));
    if(moved)break;
   }
   cards++;stageIndex++;await page.waitForTimeout(200);continue;
  }
  if(s.values.length){
   const pick=s.values.find(o=>same(o,expected))??s.values[0];
   await page.evaluate((v)=>{const b=[...document.querySelectorAll('[data-value]')].find(x=>x.getAttribute('data-value')===v) as HTMLElement;b?.click()},pick);
   cards++;stageIndex++;await page.waitForTimeout(320);continue;
  }
  if(s.words.length){
   // word order: press the sentence's words in order, then check
   const want=expected.replace(/[.,!?;:]/g,'').split(/\s+/).filter(Boolean);
   const used=new Set<number>();
   for(const w of want){
    await page.evaluate(({word,used})=>{
     const bs=[...document.querySelectorAll('[data-w]')] as HTMLElement[];
     const i=bs.findIndex((b,ix)=>!used.includes(ix)&&((b.textContent||'').trim().toLowerCase()===String(word).toLowerCase()));
     if(i>=0)bs[i].click();
     return i;
    },{word:w,used:[...used]});
    used.add(want.indexOf(w));
    await page.waitForTimeout(120);
   }
   await page.evaluate(()=>{(document.querySelector('#tw-ord') as HTMLElement)?.click()});
   cards++;stageIndex++;await page.waitForTimeout(420);continue;
  }
  if(s.skip){await page.evaluate(()=>{(document.querySelector('#tw-skip') as HTMLElement)?.click()});cards++;stageIndex++;await page.waitForTimeout(320);continue}
  if(s.mic){await page.evaluate(()=>{(document.querySelector('#tw-mic') as HTMLElement)?.click()});await page.waitForTimeout(4500);continue}
  if(s.play){await page.waitForTimeout(300);continue}
 }
 const reached=await page.locator('.result').count();
 assert.equal(reached,1,`${label}: the lesson did not reach its result screen`);
 ok(`${label}: the walk reached the end of the lesson (${cards} cards, ${stageIndex} graded stages)`);
 assert.ok(fake.completed.has(LESSON),`${label}: the server never marked the lesson complete`);
 ok(`${label}: the server marked the lesson complete`);
 await page.screenshot({path:`/downloads/u1l1-${label}-end.png`});
 assert.deepEqual(failed,[],`${label}: failed responses ${JSON.stringify(failed)}`);
 server.close();await browser.close();
}

// One width per invocation when QA_WIDTH says so, so a single run fits inside a tool timeout.
const which=process.env.QA_WIDTH||'both';
if(which==='desktop'||which==='both')await walk(1440,900,'desktop');
if(which==='phone'||which==='both')await walk(390,844,'phone');
console.log(results.length,'checks passed');
