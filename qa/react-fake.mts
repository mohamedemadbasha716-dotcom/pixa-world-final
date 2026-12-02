// Fake persistence server for the React flows. Uses the REAL plan/acceptStage grading from the shared contract.
import {planFor,initialState,acceptStage,catalogVersion} from '../src/lib/adventure/plan.ts';
export function makeFake(){
 const attempts=new Map<string,{state:any,revision:number,lesson:string}>();let n=0;const log:any[]=[];
 async function handle(route:any){
  const req=route.request();const b=JSON.parse(req.postData()||'{}');
  const ok=(o:any)=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({saved:true,...o})});
  const bad=(s:number,e:string)=>route.fulfill({status:s,contentType:'application/json',body:JSON.stringify({error:e})});
  if(b.action==='begin'){
   const p=planFor('en',b.lessonId);
   let a=[...attempts.entries()].find(([,v])=>v.lesson===b.lessonId&&!v.state.terminal&&v.state.index<p.stages.length);
   let resumed=true;if(!a){const id='att'+(++n);attempts.set(id,{state:initialState(p),revision:0,lesson:b.lessonId});a=[id,attempts.get(id)!];resumed=false}
   log.push({begin:b.lessonId,index:a[1].state.index});
   return ok({attemptId:a[0],revision:a[1].revision,index:a[1].state.index,stage:p.stages[a[1].state.index]?.id,resumed,stageIds:p.stages.map(s=>s.id),stats:{correct:a[1].state.correct,technicalSkips:a[1].state.technicalSkips,retries:a[1].state.retries}});
  }
  const a=attempts.get(b.attemptId);if(!a)return bad(403,'forbidden');if(a.revision!==b.revision)return bad(409,'revision_conflict');
  const p=planFor('en',a.lesson);
  try{
   const r=acceptStage(p,a.state,{taskId:b.taskId,answer:b.answer,outcome:b.outcome,readingAlternative:b.readingAlternative===true});
   a.state=r.state;a.revision++;log.push({answer:b.taskId,a:b.answer,outcome:b.outcome,correct:r.correct,advanced:r.advanced});
   return ok({correct:r.correct,advanced:r.advanced,index:r.state.index,stage:p.stages[r.state.index]?.id||null,revision:a.revision,completed:r.completed,stats:{correct:a.state.correct,technicalSkips:a.state.technicalSkips,retries:a.state.retries}});
  }catch(e:any){log.push({rejected:b.taskId,why:e.message});return bad(e.message==='out_of_sequence'?409:403,e.message)}
 }
 return {handle,log,attempts};
}
import fs from 'node:fs';import path from 'node:path';
// Serves the real art files that the member API serves (identity-art) from the owner's art package. Test-only stand-in for the authenticated route.
export async function serveArt(pg:any){await pg.route('**/api/english-adventure/identity-art/**',(r:any)=>{const n=decodeURIComponent(new URL(r.request().url()).pathname.split('/').pop()||'');const p=path.join(process.cwd(),'artwork-source/identity',n);fs.existsSync(p)?r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync(p)}):r.fulfill({status:404,body:''})})}
