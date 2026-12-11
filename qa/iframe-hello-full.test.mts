import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {makeFake,start,allowed,answerOf} from './iframe-harness.mts';
import {planFor} from '../src/lib/adventure/plan.ts';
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
// hello iframe remainder (60 stages after the 104 specialized): chapter by chapter to TRUE completion
{
 const fake=makeFake(true);const {server,port}=await start(fake);const page=await browser.newPage();
 // Resume state exactly as the hosted QA account: real 164-stage plan, cursor 104 (alpha-A-shape), 104 specialized stages already accepted.
 const real=planFor('en','hello').stages.map((x:any)=>x.id);
 // The cursor is where the iframe stages begin, not a fixed number: the alphabet part of
 // the plan grows and a hard-coded index silently points at a different stage.
 const cursor=real.indexOf('alpha-A-shape');assert.ok(cursor>0,'the iframe stages start at alpha-A-shape');
 assert.ok(real.slice(0,cursor).every((id:string)=>/^(learn:|en-)/.test(id)),'everything before the cursor is a taught stage');
 fake.attempts.set('att0',{id:'att0',lessonId:'hello',index:cursor,revision:152,review:0,terminal:false,ids:real,lesson:answerOf('1','hello')} as any);
 await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);await page.waitForSelector('[data-lesson="hello"]');
 const lesson:any=answerOf('1','hello');assert.equal(lesson.tasks.length,60);let wrongRoute=false;page.on('framenavigated',f=>{if(/flow=letters/.test(f.url()))wrongRoute=true});
 await page.click('[data-lesson="hello"]');await page.click('#start');
 let done=0;
 for(const ch of lesson.chapters){
  for(const id of ch.taskIds){const t=lesson.tasks.find((x:any)=>x.id===id);await page.waitForSelector('.game');console.log('task',done,t.id,t.type,'ui:',(await page.textContent('.task-counter'))?.trim());await solve(page,t);
   if(t.review){await page.waitForSelector('#next')}else await page.waitForSelector('.feedback.success #next');done++;
   if(done<60)assert.ok(!fake.completed.has('hello'),'not complete before stage 60 (at '+done+')');
   await page.click('#next');}
  if(done<60){await page.waitForSelector('.alphabet-chapters');await page.click('#start');await page.waitForSelector('.task-counter')}
 }
 await page.waitForTimeout(1500);
 assert.equal(done,60);assert.equal(real.length-cursor,60,'the plan holds exactly the 60 iframe stages after the cursor');assert.ok(fake.completed.has('hello'),'hello completed only after all 60 iframe stages');
 assert.ok(!wrongRoute,'cursor 104 never routes back to the letters flow');
 ok('hello: from the plan\'s own cursor ('+cursor+', alpha-A-shape) the 60 iframe stages reach true completion (server completed only at stage 60, never earlier)');
 await page.screenshot({path:'/tmp/shot-hello-complete.png'});
 server.close();await page.close();
}
await browser.close();console.log(results.length,'checks passed');
