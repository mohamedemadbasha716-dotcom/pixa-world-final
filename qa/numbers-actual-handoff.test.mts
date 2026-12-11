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
const fake=makeFake(true);fake.completed.add('hello');const {server,port}=await start(fake);const page=await browser.newPage();
const real=planFor('en','numbers').stages.map(x=>x.id);
// The cursor is where the number stages begin, derived from the plan so a growing
// alphabet part cannot leave it pointing at the wrong stage.
const cursor=real.indexOf('n1');assert.ok(cursor>0,'the number stages start at n1');
assert.ok(real.slice(0,cursor).every((id:string)=>/^(learn:|en-)/.test(id)),'everything before the cursor is a taught stage');
fake.attempts.set('att0',{id:'att0',lessonId:'numbers',index:cursor,revision:40,review:0,terminal:false,ids:real,lesson:answerOf('1','numbers')});let wrongRoute=false;page.on('framenavigated',f=>{if(/flow=numbers/.test(f.url()))wrongRoute=true});await page.route('http://localhost:3114/api/english-adventure/attempt',r=>r.fulfill({json:{saved:true,attemptId:'att0',revision:40,index:40,stage:'n1',stageIds:real}}));await page.route('**/qa-map',r=>r.fulfill({status:302,headers:{location:`http://127.0.0.1:${port}/api/english-adventure/play?map=1`},body:''}));await page.goto('http://localhost:3114/qa-flow?flow=numbers');await page.getByRole('button',{name:'كمّل الدرس'}).click();await page.waitForSelector('[data-lesson="numbers"]');wrongRoute=false;await page.click('[data-lesson="numbers"]');await page.click('#start');const lesson=answerOf('1','numbers');let done=0;for(const t of lesson.tasks){await page.waitForSelector('.game');await solve(page,t);await page.waitForSelector('.feedback.success #next');done++;if(done<8)assert.ok(!fake.completed.has('numbers'));await page.click('#next')}await page.waitForTimeout(800);assert.equal(done,8);assert.ok(fake.completed.has('numbers'));assert.ok(!wrongRoute);ok('actual Numbers continue click -> map -> station start at cursor40 continues at n1, completes only after all8remaining tasks, no route back to specialized game');await page.screenshot({path:'/downloads/pixa-number-iframe-complete.png'});server.close();await page.close();await browser.close();console.log(results.length,'checks passed');
