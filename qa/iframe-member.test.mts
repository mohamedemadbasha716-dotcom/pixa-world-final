import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {makeFake,start,allowed,answerOf} from './iframe-harness.mts';
const results:string[]=[];const ok=(m:string)=>{results.push('PASS '+m);console.log('PASS',m)};
const browser=await chromium.launch();
async function solve(page:any,t:any,wrong=false){
 if(t.listening)await page.click('#reading');
 const ans=String(t.answer);
 const sel=(v:string)=>page.click(`[data-journey-select="${v}"]`);
 if(wrong){
  if(t.type==='choice'||t.type==='paint'||t.type==='body'){const bad=(t.options||['head','hand','foot']).find((o:string)=>o!==ans);await page.click(`[data-value="${bad}"]`);return}
  throw new Error('wrong not supported for '+t.type);
 }
 if(t.type==='letter-pair'||t.type==='letter-word'){await sel(ans);await page.click('#journey-submit');return}
 if(t.type==='load'){for(let i=0;i<Number(ans);i++)await page.click('#plus');await page.click('#submit-load');return}
 if(t.type==='order'){const words=t.words as string[];const used=new Set<number>();for(const w of ans.split(' ')){const i=words.findIndex((x,ix)=>x===w&&!used.has(ix));used.add(i);await page.click(`[data-word="${i}"]`)}await page.click('#submit-order');return}
 await page.click(`[data-value="${ans}"]`);
}
async function runLesson(page:any,map:string,id:string,fake:any,{wrongFirst=true,stopAfter=1e9}={}){
 const lesson:any=answerOf(map,id)!;await page.click(`[data-lesson="${id}"]`);await page.click('#start');
 let n=0;for(const t of lesson.tasks){
  await page.waitForSelector('.game');
  const counter=await page.textContent('.task-counter');
  if(wrongFirst&&n===0&&['choice','paint','body'].includes(t.type)){
   await solve(page,t,true);await page.waitForSelector('.feedback.retry strong');
   assert.match(await page.textContent('.task-counter')!,/^\s*1 \//);ok(id+': wrong answer does not advance cursor');
  }
  await solve(page,t);
  if(t.review){await page.waitForSelector('#next')}else await page.waitForSelector('.feedback.success #next');
  n++;if(n>=stopAfter)return n;
  await page.click('#next');
 }
 return n;
}
// T1 family: wrong answer, resume after reload, completion, unlock
{
 const fake=makeFake(true);fake.completed.add('hello');fake.completed.add('numbers');
 const {server,port}=await start(fake);const page=await browser.newPage();
 const url=`http://127.0.0.1:${port}/api/english-adventure/play?map=1`;
 await page.goto(url);await page.waitForSelector('[data-lesson]');
 assert.ok(await page.$('.practice-map-nav'));ok('map switcher present for learner');
 assert.equal(await page.locator('.station.locked').count(),2);ok('map1 stations after family locked from server allowed list (colours, body)');
 await runLesson(page,'1','family',fake,{wrongFirst:true,stopAfter:3});
 await page.reload();await page.waitForSelector('[data-lesson]');await page.click('[data-lesson="family"]');await page.click('#start');await page.waitForSelector('.game');
 assert.match((await page.textContent('.task-counter'))!,/^\s*4 \//);ok('family: reload resumes at server cursor index 3 (task 4)');
 // the first-answer drop case: begin then answer must hit server with the resumed attempt
 assert.equal(fake.log.filter(x=>x.action==='begin').length,2);
 const lesson:any=answerOf('1','family');
 for(let i=3;i<lesson.tasks.length;i++){const t=lesson.tasks[i];await solve(page,t);await page.waitForSelector('.feedback.success #next');if(i<lesson.tasks.length-1)await page.click('#next')}
 await page.click('#next');await page.waitForSelector('.result h1');
 assert.ok(fake.completed.has('family'));ok('family: completion confirmed by server only');
 await page.click('#return-map');await page.waitForSelector('[data-lesson="colours"]');
 assert.equal(await page.locator('.station.locked').count(),1);ok('colours unlocked after refetch of allowed list, body still locked');
 // local state never grants: answers never in lesson payload
 const payload=await page.evaluate(async()=>await (await fetch('/api/english-adventure/lesson?id=colours&map=1')).json());
 assert.ok(payload.tasks.every((t:any)=>!('answer' in t)));ok('lesson payload carries no answers');
 server.close();await page.close();
}
// T2 specialized phases pending -> redirect to specialized flow
{
 const fake=makeFake(false);const {server,port}=await start(fake);const page=await browser.newPage();
 await page.route('**/english-adventure?flow=**',r=>r.fulfill({status:200,contentType:'text/html',body:'redirected'}));
 await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);await page.waitForSelector('[data-lesson="hello"]');
 await page.click('[data-lesson="hello"]');await page.click('#start');await page.waitForURL(/flow=letters/);ok('hello: pending specialized letters stage routes to letters flow, iframe tasks not run');
 server.close();await page.close();
}
// T3 chapter order enforced by server cursor
{
 const fake=makeFake(true);const {server,port}=await start(fake);const page=await browser.newPage();
 await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);await page.waitForSelector('[data-lesson="hello"]');
 await page.click('[data-lesson="hello"]');await page.click('[data-chapter="letters-f-j"]');await page.click('#start');
 await page.waitForSelector('#dialog[open]');
 assert.equal(await page.getAttribute('[data-chapter][aria-pressed="true"]','data-chapter'),'letters-a-e');ok('hello: starting a later chapter jumps back to the chapter the server expects');
 await page.click('#close-dialog');await page.click('#start');
 const lesson:any=answerOf('1','hello');const ch=lesson.chapters[0];
 for(let i=0;i<ch.taskIds.length;i++){const t=lesson.tasks.find((x:any)=>x.id===ch.taskIds[i]);await page.waitForSelector('.game');await solve(page,t);await page.waitForSelector('.feedback.success #next');await page.click('#next')}
 await page.waitForSelector('.alphabet-chapters');
 assert.equal(await page.getAttribute('[data-chapter][aria-pressed="true"]','data-chapter'),'letters-f-j');ok('hello: finishing a chapter opens the next chapter, not a false lesson-complete screen');
 assert.ok(!fake.completed.has('hello'));
 server.close();await page.close();
}
await browser.close();console.log(results.length,'checks passed');
