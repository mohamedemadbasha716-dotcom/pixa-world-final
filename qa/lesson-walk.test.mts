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
 for(let guard=0;guard<400;guard++){
  if(await page.locator('.result').count())break;
  await page.waitForTimeout(90);
  const s=await page.evaluate(()=>({
   teach:!!document.querySelector('#tw-next'),
   write:!!document.querySelector('#tw-in'),
   tiles:document.querySelectorAll('.wc-tile').length,
   opts:[...document.querySelectorAll('.tw-opt')].map(b=>b.getAttribute('data-opt')),
   values:[...document.querySelectorAll('[data-value]')].map(b=>b.getAttribute('data-value')),
   mic:!!document.querySelector('.tw-mic'),
   skip:!!document.querySelector('#tw-skip'),
   play:document.querySelectorAll('.play-area button').length,
  }));
  const expected=String(stages[stageIndex]?.expected??'');
  if(s.teach){await page.click('#tw-next');cards++;continue}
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
    await page.click('#tw-tile-check');
   }
   cards++;stageIndex++;await page.waitForTimeout(450);continue;
  }
  if(s.write){
   await page.fill('#tw-in',expected);await page.click('#tw-check');
   cards++;stageIndex++;await page.waitForTimeout(450);continue;
  }
  if(s.opts.length){
   const pick=s.opts.find(o=>same(o,expected))??s.opts[0];
   await page.evaluate((v)=>{const b=[...document.querySelectorAll('.tw-opt')].find(x=>x.getAttribute('data-opt')===v) as HTMLElement;b?.click()},pick);
   cards++;stageIndex++;await page.waitForTimeout(450);continue;
  }
  if(s.values.length){
   const pick=s.values.find(o=>same(o,expected))??s.values[0];
   await page.evaluate((v)=>{const b=[...document.querySelectorAll('[data-value]')].find(x=>x.getAttribute('data-value')===v) as HTMLElement;b?.click()},pick);
   cards++;stageIndex++;await page.waitForTimeout(450);continue;
  }
  if(s.skip){await page.click('#tw-skip');cards++;stageIndex++;await page.waitForTimeout(450);continue}
  if(s.mic){await page.click('#tw-mic');await page.waitForTimeout(1500);continue}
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
