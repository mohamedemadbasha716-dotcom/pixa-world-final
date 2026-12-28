import 'server-only';
import {cookies} from 'next/headers';
import {identity,database,privateHeaders,safeMutation} from '../englishAdventure/server';
import {allowedLessons} from '../languageAdventure/entitlement.server';
import {activeChild,childArg,childProfilesOn} from '../childProfile.server';
import {plans,planFor,catalogVersion,semanticHash,initialState,acceptStage,type AttemptState} from './plan';
export {privateHeaders,safeMutation};
export function enabled(){if(process.env.PIXA_ADVENTURE_PERSISTENCE!=='enabled')throw Error('feature_disabled')}
/* No-storage mode. A preview deployment that has no service-role key still has to open and play a
   lesson - reading and walking it needs no database at all. When the database is unreachable the
   attempt lives in this process for the length of the visit: it grades exactly as the SQL does,
   and it saves nothing, so nothing can be lost or half-written. */
type MemoryAttempt={userId:string;language:string;lessonId:string;revision:number;state:AttemptState;expires:number};
const memoryAttempts=new Map<string,MemoryAttempt>();
const MEMORY_TTL_MS=60*60*1000;
function storageDown(e:unknown){const m=e instanceof Error?e.message:'';return m==='configuration_unavailable'||m==='storage_unavailable'}
function sweepMemory(){const now=Date.now();for(const [id,a] of memoryAttempts)if(a.expires<now)memoryAttempts.delete(id)}
export function memoryBegin(userId:string,language:string,lessonId:string){
 sweepMemory();const p=planFor(language,lessonId);const id='mem-'+Math.random().toString(36).slice(2)+Date.now().toString(36);
 memoryAttempts.set(id,{userId,language:p.language,lessonId:p.lessonId,revision:0,state:initialState(p),expires:Date.now()+MEMORY_TTL_MS});
 return {attemptId:id,revision:0,index:0,stage:p.stages[0]?.id,resumed:false,stageIds:p.stages.map(s=>s.id),stats:{correct:0,wrong:0},score:0,saved:false};}
export function memoryAnswer(userId:string,body:any){
 const row=memoryAttempts.get(String(body&&body.attemptId));if(!row||row.userId!==userId)throw Error('forbidden');
 if(row.expires<Date.now())throw Error('attempt_expired');
 if(row.revision!==body.revision)throw Error('revision_conflict');
 const p=planFor(row.language,row.lessonId);const next=acceptStage(p,row.state,body);
 row.state=next.state;row.revision=row.revision+1;
 return {correct:next.correct,advanced:next.advanced,index:next.state.index,stage:p.stages[next.state.index]?.id||null,revision:row.revision,completed:next.completed,score:next.score,stats:attemptStats(next.state),saved:false};}
export async function actorFor(request:Request,guest=false){enabled();const h=new Headers(request.headers);if(!h.has('authorization')){const token=(await cookies()).get('pixa_adventure_session')?.value;if(token)h.set('authorization','Bearer '+token)}return identity(new Request(request.url,{headers:h}),guest)}
export function statusFor(e:unknown){const m=e instanceof Error?e.message:'';return m==='feature_disabled'?503:m==='unauthenticated'?401:['forbidden','lesson_locked','unknown_lesson'].includes(m)?403:['revision_conflict','catalog_stale','out_of_sequence','attempt_finished','attempt_expired'].includes(m)?409:['invalid_answer','bad_request'].includes(m)?400:503}
export async function ownProgress(userId:string,language:string){let q=database().from('adventure_progress').select('language,lesson_id,completed,best_score,position').eq('user_id',userId).eq('language',language);if(childProfilesOn())q=q.eq('child_id',(await activeChild(userId)).key);const {data,error}=await q;if(error)throw Error('storage_unavailable');return data||[]}
export async function bootstrapFor(userId:string,owner:boolean,language:string){const list=plans.filter(p=>p.language===language);if(!list.length)throw Error('unknown_lesson');if(owner)return {owner:true,saving:false,version:catalogVersion,semanticHash,allowed:list.map(p=>p.lessonId),progress:[]};
 const db=database();
 // The active row is what production grades against. A build that names its own label - a
 // preview running the book's version - cannot equal the active row by definition, so it is
 // checked against the versions the database actually holds instead. Production keeps the
 // strict check it always had.
 const pinned=!!(process.env.PIXA_CATALOG_VERSION||process.env.VERCEL_ENV==='preview');
 if(pinned){const {data:known,error:knownError}=await db.from('adventure_catalog_versions').select('catalog_version').eq('catalog_version',catalogVersion).maybeSingle();if(knownError||!known)throw Error('catalog_stale')}
 else{const {data:active,error:versionError}=await db.from('adventure_catalog_active').select('catalog_version').single();if(versionError||active?.catalog_version!==catalogVersion)throw Error('catalog_stale')}
 const progress=await ownProgress(userId,language);const open=await allowedLessons(userId,language);const allowed=list.map(p=>p.lessonId).filter(id=>open.has(id));
 return {owner:false,saving:true,version:catalogVersion,semanticHash,allowed,progress};}
export function attemptStats(state:Partial<AttemptState>){const count=(n:unknown)=>typeof n==='number'&&Number.isSafeInteger(n)&&n>=0?n:0;return {correct:count(state.correct),technicalSkips:count(state.technicalSkips),retries:count(state.retries)}}
async function resumeState(userId:string,p:ReturnType<typeof planFor>){const base=initialState(p);let q=database().from('adventure_progress').select('position,completed').eq('user_id',userId).eq('language',p.language).eq('lesson_id',p.lessonId);if(childProfilesOn())q=q.eq('child_id',(await activeChild(userId)).key);const {data,error}=await q.maybeSingle();if(error||!data||data.completed)return base;const pos=data.position as {index?:unknown;stage?:unknown}|null;const i=pos?.index;if(typeof i!=='number'||!Number.isInteger(i)||i<0||i>=p.stages.length)return base;if(p.stages[i]?.id!==pos?.stage)return base;return {...base,index:i}}
export async function beginFor(userId:string,owner:boolean,language:unknown,lessonId:unknown){/* The owner runs the lesson for real: a preview that refuses to move is worth less than one that leaves a trace on his own account. Everyone else is unchanged - access is still the server's allowed list, and a signed-out request never reaches here. */const p=planFor(language,lessonId);let state,child;try{state=await resumeState(userId,p);child=await activeChild(userId)}catch(e){if(storageDown(e))return memoryBegin(userId,p.language,p.lessonId);throw e}
 let begun;try{begun=await database().rpc('adventure_begin_attempt',{p_user:userId,p_language:p.language,p_lesson:p.lessonId,p_catalog_version:catalogVersion,p_state:state,...(child.child?{p_ttl_minutes:120}:{}),...childArg(child)})}catch(e){if(storageDown(e))return memoryBegin(userId,p.language,p.lessonId);throw e}
 const {data,error}=begun;if(error)throw Error(error.message.includes('catalog')?'catalog_stale':error.message.includes('locked')?'lesson_locked':'storage_unavailable');const row=data?.[0];if(!row||row.state?.version!==catalogVersion)throw Error('catalog_stale');return {attemptId:row.attempt_id,revision:row.revision,index:row.state.index,stage:p.stages[row.state.index]?.id,resumed:row.resumed,stageIds:p.stages.map(s=>s.id),stats:attemptStats(row.state),score:Math.floor(attemptStats(row.state).correct/p.stages.length*100),saved:true};}
export async function answerFor(userId:string,owner:boolean,body:any){if(body&&typeof body.attemptId==='string'&&body.attemptId.startsWith('mem-'))return memoryAnswer(userId,body);if(typeof body.attemptId!=='string'||!Number.isInteger(body.revision)||body.revision<0||typeof body.taskId!=='string')throw Error('invalid_answer');let db;try{db=database()}catch(e){if(storageDown(e))throw Error('attempt_expired');throw e}const {data:row,error:readError}=await db.from('adventure_attempts').select('id,user_id,language,lesson_id,catalog_version,state,revision').eq('id',body.attemptId).eq('user_id',userId).single();if(readError||!row)throw Error('forbidden');if(row.catalog_version!==catalogVersion)throw Error('catalog_stale');if(row.revision!==body.revision)throw Error('revision_conflict');const p=planFor(row.language,row.lesson_id);const next=acceptStage(p,row.state as AttemptState,body);
 const {data,error}=await db.rpc('adventure_save_attempt',{p_user:userId,p_attempt:row.id,p_expected_revision:body.revision,p_state:next.state,p_completed:next.completed,p_score:next.score,p_position:next.position});if(error)throw Error(error.message.includes('revision')?'revision_conflict':error.message.includes('expired')?'attempt_expired':error.message.includes('finished')?'attempt_finished':error.message.includes('catalog')?'catalog_stale':error.message.includes('locked')?'lesson_locked':'storage_unavailable');const saved=data?.[0];if(!saved||saved.revision!==body.revision+1)throw Error('storage_unavailable');return {correct:next.correct,advanced:next.advanced,index:next.state.index,stage:p.stages[next.state.index]?.id||null,revision:saved.revision,completed:next.completed,score:next.score,stats:attemptStats(next.state),saved:true};}

const known=['feature_disabled','unauthenticated','forbidden','lesson_locked','unknown_lesson','revision_conflict','catalog_stale','out_of_sequence','attempt_finished','attempt_expired','invalid_answer','bad_request','storage_unavailable'];
export function safeError(e:unknown){const m=e instanceof Error?e.message:'';return known.includes(m)?m:'storage_unavailable'}
