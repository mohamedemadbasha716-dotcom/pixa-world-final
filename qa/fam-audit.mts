import {chromium} from 'playwright';import {makeFake,start,allowed,answerOf} from './iframe-harness.mts';const browser=await chromium.launch();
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
const fake=makeFake(true);const {server,port}=await start(fake);import {mapLessons} from '../src/lib/englishAdventure/member.server.ts';for(const m of ['1','2','3','4','5'])for(const l of mapLessons(m as any))fake.completed.add((l as any).id);
const T:any={load:['numbers',0],order:['numbers',5]};
for(const [name,vp] of [['mob',{width:390,height:844}]] as any){
 for(const [type,[id,idx]] of Object.entries(T) as any){
  fake.attempts.clear();const ctx=await browser.newContext({viewport:vp,isMobile:name==='mob',deviceScaleFactor:1});const page=await ctx.newPage();
  page.on('pageerror',e=>console.log('PAGEERR',type,name,e.message.slice(0,120)));
  await page.goto(`http://127.0.0.1:${port}/api/english-adventure/play?map=1`);await page.waitForSelector('[data-lesson]',{timeout:15000}).catch(()=>{});
  const lesson:any=answerOf('1',id);
  await page.click(`[data-lesson="${id}"]`).catch(e=>console.log('nolesson',id));await page.click('#start').catch(()=>{});
  for(let i=0;i<=idx;i++){const t=lesson.tasks[i];await page.waitForSelector('.game',{timeout:5000}).catch(()=>{});
   if(i===idx){await page.waitForTimeout(800);await page.screenshot({path:`/tmp/fam-${name}-${type}.png`});console.log('shot',name,type,t.type);break}
   try{await solve(page,t);await page.waitForSelector('.feedback #next',{timeout:4000});await page.click('#next')}catch(e){console.log("solvefail",type,i,String(e).slice(0,400));break}}
  await ctx.close();}}
await browser.close();server.close();process.exit(0);
