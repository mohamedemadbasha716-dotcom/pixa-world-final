// The learner's own path, on the lesson the map actually opens: unit map -> unit 1 -> the lesson's
// cards, inside one document.
//
// This script used to drive `hello`, a five-task draft lesson that the map no longer carries. The
// lesson ids a child can reach now are the book's units (u1l1, g1u2l1 ...), so every step below is
// written against g1u1l1 and against the markup the player renders today: the unit map with its
// unit points, the lesson card (.tw) with its own art, and the server cursor that decides which
// stage comes next. Nothing here reads an answer out of the page: the fixture lesson is the source
// of truth for what the right answer is, and the last check proves the payload a learner receives
// carries none.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {makeFake,start,stagesOf} from './iframe-harness.mts';
const results:string[]=[];const ok=(m:string)=>{results.push('PASS '+m);console.log('PASS',m)};
const LESSON='u1l1';
// A fake microphone, so the speech card opens instead of hanging on a permission prompt. The
// recogniser is still absent, which is what a browser without one does, and the player must offer
// its own skip there rather than pretend the child said something.
const browser=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});

// One card, answered. The player draws several kinds of card, so this reads the card in front of it
// rather than assuming a lesson's shape: the teaching cards (.tw), the older game cards
// ([data-value], the journey select, the word order, the number load), and the speech card's own
// no-credit skip, which is the only way a headless browser can pass a stage that needs a microphone.
async function detect(page:any){
 if(await page.locator('#tw-next').count())return 'teach';
 if(await page.locator('#tw-in, .tw-input').count())return 'write';
 if(await page.locator('.tw-opt').count())return 'choice';
 if(await page.locator('#tw-skip').count())return 'speech';
 if(await page.locator('.tw-mic').count())return 'mic';
 if(await page.locator('[data-value]').count())return 'value';
 if(await page.locator('[data-journey-select]').count())return 'journey';
 if(await page.locator('#submit-order').count())return 'order';
 if(await page.locator('#submit-load').count())return 'load';
 return 'unknown';
}
const sameText=(a:unknown,b:unknown)=>String(a??'').trim().toLowerCase()===String(b??'').trim().toLowerCase();
async function clickMatching(page:any,selector:string,attribute:string,text:string){
 const values:string[]=await page.locator(selector).evaluateAll((bs:any[],attr:string)=>bs.map(b=>b.getAttribute(attr)),attribute);
 const i=values.findIndex(v=>sameText(v,text));
 assert.ok(i>=0,`no ${selector} matching ${text} in ${JSON.stringify(values)}`);
 await page.locator(selector).nth(i).click();
}
async function answer(page:any,text:string,{wrong=false}:{wrong?:boolean}={}){
 const kind=await detect(page);
 if(kind==='teach'){await page.click('#tw-next');return}
 if(kind==='write'){
  await page.fill('#tw-in, .tw-input',wrong?String(text)+'zz':String(text));
  await page.click('#tw-check');return}
 if(kind==='choice'){
  const options:string[]=await page.locator('.tw-opt').evaluateAll((bs:any[])=>bs.map(b=>b.getAttribute('data-opt')));
  const pick=options.find(o=>sameText(o,text)!==wrong);
  assert.ok(pick!==undefined,'no option to click for '+text);
  await page.click('.tw-opt[data-opt="'+String(pick).replace(/"/g,'\"')+'"]');return}
 if(kind==='speech'){await page.click('#tw-skip');return}
 if(kind==='mic'){
  // No microphone and no recogniser here. Pressing the mic is what a child does; the player then
  // offers its own no-credit skip, and that skip is the only honest way past a stage that needs a
  // voice. If the player does not offer it, this fails rather than pretending the stage passed.
  await page.click('#tw-mic');
  await page.waitForTimeout(1500);
  if(!await page.locator('#tw-skip').count())await page.waitForTimeout(2500);
  assert.ok(await page.locator('#tw-skip').count(),'a speech card offered no skip: '+(await page.textContent('#tw-mic-status')));
  await page.click('#tw-skip');return}
 if(kind==='value'){
  if(wrong){
   const vals:string[]=await page.locator('[data-value]').evaluateAll((bs:any[])=>bs.map(b=>b.getAttribute('data-value')));
   const bad=vals.find(v=>!sameText(v,text));assert.ok(bad!==undefined,'no wrong value to click');
   await page.click('[data-value="'+bad+'"]');return}
  await clickMatching(page,'[data-value]','data-value',String(text));return}
 if(kind==='journey'){await clickMatching(page,'[data-journey-select]','data-journey-select',String(text));await page.click('#journey-submit');return}
 if(kind==='order'){
  const words:string[]=await page.locator('[data-word]').evaluateAll((bs:any[])=>bs.map(b=>(b.textContent||'').trim()));
  const used=new Set<number>();
  for(const w of String(text).split(/\s+/)){
   const i=words.findIndex((x,ix)=>sameText(x,w)&&!used.has(ix));
   assert.ok(i>=0,`no tile for ${w} in ${JSON.stringify(words)}`);used.add(i);
   await page.locator('[data-word]').nth(i).click();}
  await page.click('#submit-order');return}
 if(kind==='load'){
  const n=Number(String(text).replace(/\D/g,''));
  for(let i=0;i<n;i++)await page.click('#plus');
  await page.click('#submit-load');return}
 if(kind==='unknown'){
  const html=await page.locator('main').first().innerHTML();
  console.log('UNKNOWN CARD',html.replace(/<svg[\s\S]*?<\/svg>/g,'<svg/>').slice(0,1200));
 }
 throw new Error('cannot answer a '+kind+' card');
}
async function nextGraded(page:any){
 for(let guard=0;guard<40;guard++){
  const kind=await detect(page);
  if(kind!=='teach')return kind;
  await page.click('#tw-next');await page.waitForTimeout(250);
 }
 throw new Error('the plan never reached a graded card');
}
// The server's cursor after an answer, read from the fake: what actually advanced, not what the
// page claims.
const cursor=(fake:any,lessonId:string)=>{const a=[...fake.attempts.values()].find((x:any)=>x.lessonId===lessonId);return a?a.index:-1};

{
 const fake=makeFake(true);
 const {server,port}=await start(fake);
 const context=await browser.newContext({permissions:['microphone']});
 const page=await context.newPage();
 const navigations:string[]=[];page.on('framenavigated',f=>{if(f===page.mainFrame())navigations.push(f.url())});
 const failed:any[]=[];page.on('response',r=>{if(r.status()>=400)failed.push(r.status()+' '+r.url())});
 await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);
 await page.waitForSelector('[data-unit]');

 // The map a child lands on: the unit map, twelve units, the first one open.
 assert.equal(await page.locator('[data-unit]').count(),12);ok('map 1 opens on twelve units');
 assert.equal((await page.locator('.map-intro h1').textContent())?.trim(),'جزيرة البدايات');ok('the unit map names the island the child is on');
 assert.equal(await page.locator('.unit-point.open').count(),1);
 assert.equal(await page.locator('.unit-point.locked').count(),11);ok('only the first unit is open before any completion');

 // Unit 1 opens the lesson in this document, not by a navigation: that is what keeps the child's
 // audio permission on the tap that started it.
 await page.click('[data-unit="1"]');
 await page.waitForSelector('.tw');
 assert.equal(navigations.length,1,`a full navigation happened: ${JSON.stringify(navigations)}`);
 ok('unit 1 opens the lesson in the same document (one navigation in total, the first load)');

 // The lesson's own art: the room behind the card and the Leo badge beside the pill. Both 404'd in
 // this harness once and put a broken-image icon in every screenshot of a lesson.
 const images=await page.evaluate(()=>Array.from(document.querySelectorAll('.tw-bg img, .tw-logo img')).map((i:any)=>({src:i.getAttribute('src'),w:i.naturalWidth,h:i.naturalHeight})));
 assert.equal(images.length,2,JSON.stringify(images));
 assert.ok(images.every(i=>i.w>0&&i.h>0),'lesson art did not load: '+JSON.stringify(images));
 ok('lesson background and Leo badge both load (no broken-image icon)');

 const {stages}=stagesOf(LESSON);
 ok(`lesson plan: ${stages.length} graded stages, first is ${stages[0].id}`);

 // The first graded card, answered wrongly on purpose. The cursor must not move, and the page must
 // not pretend it did.
 await nextGraded(page);
 const before=cursor(fake,LESSON);
 assert.equal(before,0,'the first graded stage is not the server cursor');
 await answer(page,String(stages[0].expected),{wrong:true});
 await page.waitForTimeout(700);
 assert.equal(cursor(fake,LESSON),0);ok('wrong answer does not advance the server cursor');
 assert.ok(await page.locator('.tw').count(),'the card was replaced after a wrong answer');
 ok('wrong answer keeps the child on the same card');

 // Right answer: the cursor moves, and only because the server said so.
 await answer(page,String(stages[0].expected));
 await page.waitForTimeout(1200);
 assert.equal(cursor(fake,LESSON),1);ok('right answer advances the server cursor');

 // Two more cards, then a reload. The cursor is advanced past the stages this browser cannot take
 // for real - a speech stage needs a microphone and a recogniser - exactly as the server would
 // leave it for an account that used a device; the cards that can be answered here are answered
 // here, not simulated.
 const attempt:any=[...fake.attempts.values()].find((x:any)=>x.lessonId===LESSON);
 const walkable:number[]=attempt.stages.map((st:any,i:number)=>({st,i})).filter(({st}:any)=>!st.technicalSkip).map(({i}:any)=>i);
 const second=walkable.find(i=>i>0), third=walkable.find(i=>i>second);
 assert.ok(second!==undefined&&third!==undefined,'this lesson has no second walkable stage');
 attempt.index=second;
 await page.reload();
 await page.waitForSelector('[data-unit]');
 await page.click('[data-unit="1"]');
 await page.waitForSelector('.tw');
 await nextGraded(page);
 await answer(page,String(attempt.stages[second].expected));
 await page.waitForTimeout(1200);
 assert.equal(cursor(fake,LESSON),second+1);ok(`a card on the ${second+1}th stage advances the cursor`);

 // The reload-resume check: put the cursor on a later stage, reload, and the child must land on
 // that stage's card rather than at the top of the lesson.
 attempt.index=third;
 await page.reload();
 try{await page.waitForSelector('[data-unit]',{timeout:15000})}catch(e){console.log('NO UNITS AFTER RESUME RELOAD url=',page.url(),'text=',(await page.locator('body').innerText()).slice(0,300));throw e}
 await page.click('[data-unit="1"]');
 try{await page.waitForSelector('.tw',{timeout:8000})}catch(e){console.log('NO CARD AFTER RESUME',(await page.locator('main').first().innerText()).slice(0,500));throw e}
 await nextGraded(page);
 const shown=(await page.locator('.tw-word, .wc-word').first().textContent()||'').trim();
 const tasks:any[]=await page.evaluate(async(id)=>{const r=await fetch('/api/english-adventure/lesson?id='+id+'&map=1');const l=await r.json();return l.tasks.map((t:any)=>({id:t.id,text:t.text}))},LESSON);
 const want=String(tasks.find(t=>t.id===attempt.stages[third].id)?.text||'').trim();
 assert.equal(shown.toLowerCase(),want.toLowerCase());
 ok(`reload resumes at the server cursor (stage ${attempt.stages[third].id}), not at the first card`);

 // The last stage, reached the way an account reaches it: by having answered everything before it.
 // The test does not walk 91 cards; it puts the server's own cursor where the work would have left
 // it, then lets the player answer the final stage for real.
 const reviews=attempt.stages.filter((st:any)=>st.review).length;
 attempt.index=attempt.stages.length-1;attempt.review=reviews;
 await page.reload();
 await page.waitForSelector('[data-unit]');
 await page.click('[data-unit="1"]');
 await page.waitForSelector('.tw');
 await nextGraded(page);
 await answer(page,String(attempt.stages[attempt.index].expected));
 await page.waitForSelector('.result h1');
 assert.ok(fake.completed.has(LESSON));ok('completion is confirmed by the server, not by the page');
 assert.equal(cursor(fake,LESSON),attempt.stages.length);

 // Back to the map: the unlock comes from the refetched allowed list, not from local state.
 await page.click('#return-map');
 await page.waitForSelector('[data-unit]');
 assert.equal(await page.locator('.unit-point.open').count(),2);
 assert.equal(await page.locator('.unit-point.locked').count(),10);ok('unit 2 unlocked after the server refetch, ten still locked');

 // Nothing in what a learner receives carries an answer.
 const payload=await page.evaluate(async(id)=>await (await fetch('/api/english-adventure/lesson?id='+id+'&map=1')).json(),LESSON);
 assert.ok(payload.tasks.length>0);
 assert.ok(payload.tasks.every((t:any)=>!('answer' in t)));ok('lesson payload carries no answers');
 assert.deepEqual(failed,[]);
 ok('no failed responses in the whole flow');
 server.close();await page.close();
}
await browser.close();
console.log(results.length,'checks passed');
