'use client';
import {createContext,useCallback,useContext,useEffect,useRef,useState,type ReactNode} from 'react';
/** Server-confirmed progress for the specialized English letters and numbers screens.
 * The learner's answer is sent to the server, the server grades it and owns the cursor.
 * Nothing here grants completion; a failed or missing reply never advances the screen.
 * Not tamper-proof client grading: a modified client can still send answers, but it cannot
 * skip stages, claim a score or complete a lesson without correct server-graded answers. */
export type SyncReply={correct:boolean;advanced:boolean;stage:string|null;completed:boolean};
export type SyncStats={correct:number;technicalSkips:number;retries:number};
type Value={active:boolean;ready:boolean;error:string;stage:string|null;stats:SyncStats|null;submit:(taskId:string,answer:string|number,outcome?:'technical-skip',local?:boolean)=>Promise<SyncReply|null>};
const Ctx=createContext<Value>({active:false,ready:true,error:'',stage:null,stats:null,submit:async()=>null});
export const useStageSync=()=>useContext(Ctx);
type Attempt={attemptId:string;revision:number};
async function post(body:object){
 const r=await fetch('/api/english-adventure/attempt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',credentials:'same-origin'});
 const value=await r.json().catch(()=>null);
 if(!r.ok||!value||value.saved!==true)throw new Error(r.status===401?'sign_in_required':r.status===403?'locked':'not_saved');
 return value;
}
export function StageSyncProvider({lessonId,children,onUnavailable}:{lessonId:string;children:ReactNode;onUnavailable?:(reason:string)=>void}){
 const attempt=useRef<Attempt|null>(null),busy=useRef(false),ids=useRef<string[]>([]),cursor=useRef<string|null>(null),readOnly=useRef(false);
 const [state,setState]=useState<{ready:boolean;error:string;stage:string|null}>({ready:false,error:'',stage:null});const [stats,setStats]=useState<SyncStats|null>(null);
 const readStats=(v:any)=>{const c=(n:unknown)=>typeof n==='number'&&Number.isSafeInteger(n)&&n>=0?n:0;if(v&&typeof v==='object'&&typeof v.correct==='number')setStats({correct:c(v.correct),technicalSkips:c(v.technicalSkips),retries:c(v.retries)})};
 const begin=useCallback(async()=>{const b=await post({action:'begin',lessonId});attempt.current={attemptId:b.attemptId,revision:b.revision};ids.current=Array.isArray(b.stageIds)?b.stageIds:ids.current;cursor.current=b.stage??null;readStats(b.stats);setState({ready:true,error:'',stage:b.stage??null})},[lessonId]);
 useEffect(()=>{let live=true;begin().catch(e=>{if(!live)return;const reason=e instanceof Error?e.message:'not_saved';if(reason==='lesson_locked'||reason==='forbidden'||reason==='locked'){readOnly.current=true;setState({ready:true,error:'',stage:null});return}setState({ready:false,error:reason,stage:null});onUnavailable?.(reason)});return()=>{live=false}},[begin,onUnavailable]);
 const submit=useCallback(async(taskId:string,answer:string|number,outcome?:'technical-skip',local?:boolean)=>{
  if(!attempt.current||busy.current)return null;
  if(readOnly.current)return {correct:true,advanced:true,stage:cursor.current,completed:false} as SyncReply;
  // Replay of an already accepted earlier stage (reteach after a failed group): checked locally, no server write, no score, no advancement.
  {const ti=ids.current.indexOf(taskId),ci=cursor.current===null?ids.current.length:ids.current.indexOf(cursor.current);if(ti>=0&&ci>=0&&ti<ci&&typeof local==='boolean')return {correct:local,advanced:false,stage:cursor.current,completed:false} as SyncReply}
  busy.current=true;
  try{
   const a=attempt.current;
   const r=await post({action:'answer',attemptId:a.attemptId,revision:a.revision,taskId,answer,...(outcome?{outcome}:{})});
   attempt.current={attemptId:a.attemptId,revision:r.revision};
   cursor.current=r.stage??null;readStats(r.stats);setState(s=>({...s,error:'',stage:r.stage??null}));
   return {correct:r.correct===true,advanced:r.advanced===true,stage:r.stage??null,completed:r.completed===true} as SyncReply;
  }catch(e){
   // Stale revision or expired attempt: drop it and resume from the server cursor on the next try.
   attempt.current=null;const reason=e instanceof Error?e.message:'not_saved';
   // A lapsed account replaying a lesson it already finished: nothing may be written, so nothing is attempted and nothing is warned about.
   if(reason==='lesson_locked'||reason==='forbidden'||reason==='locked'){readOnly.current=true;setState(s=>({...s,error:''}));return {correct:true,advanced:true,stage:cursor.current,completed:false} as SyncReply}
   setState(s=>({...s,error:reason}));
   begin().catch(()=>{});return null;
  }finally{busy.current=false}
 },[begin]);
 return <Ctx.Provider value={{active:true,ready:state.ready,error:state.error,stage:state.stage,stats,submit}}>
  {state.error&&<p role="alert" dir="rtl" className="fixed top-2 inset-x-2 z-[80] mx-auto max-w-md rounded-xl bg-red-900/95 text-white text-center text-sm p-3">التقدم ما اتحفظش. اتصالك أو صلاحية الدرس اتغيرت. حاول تاني.</p>}
  {children}
 </Ctx.Provider>;
}
