import {NextResponse} from 'next/server';
import {identity,privateHeaders,errorStatus,safeMutation} from '@/lib/englishAdventure/server';
import {enabled,bootstrapFor,statusFor} from '@/lib/adventure/server';
import {mapSummary} from '@/lib/englishAdventure/member.server';
const cookieOptions={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict' as const,path:'/api/english-adventure'};
async function bootstrap(request:Request,setCookie:boolean){
 try{if(setCookie)safeMutation(request);const {actor,token}=await identity(request);
 const practice=new URL(request.url).searchParams.get('practice')==='1';
 let payload:Record<string,unknown>;
 if(practice){if(!actor.isAdmin)throw new Error('forbidden');payload={userId:actor.id,admin:true,practice:true,completed:[],best:0};}
 else{
  enabled();
  // The owner walks the member curriculum as a read-only preview: every lesson open, nothing
  // saved. Saved play stays for learner accounts only, so no row of his can be written.
  const owner=!!actor.isAdmin;
  const state=await bootstrapFor(actor.id,owner,'en');
  const progress=(state.progress||[]) as {lesson_id:string;completed:boolean;best_score?:number}[];
  const allowed=new Set<string>(state.allowed);
  payload={userId:actor.id,admin:owner,saving:!owner,preview:owner,version:state.version,allowed:state.allowed,
   completed:progress.filter(p=>p.completed).map(p=>p.lesson_id),best:Math.max(0,...progress.map(p=>p.best_score||0)),
   maps:mapSummary().map(m=>({id:m.id,open:m.lessons.some(id=>allowed.has(id))}))};
 }
 const response=NextResponse.json(payload,{headers:privateHeaders});
 if(setCookie)response.cookies.set('pixa_english_session',token,{...cookieOptions,maxAge:3600});
 return response;}catch(error){/* Each failure says which one it is: a refusal, a stale catalog and a missing credential used to arrive as the same body, which is how a forbidden owner looked like broken storage for a whole night. */const message=error instanceof Error?error.message:'';if(message)console.error('bootstrap:',message);const code=['feature_disabled','storage_unavailable','catalog_stale','forbidden','unauthenticated','lesson_locked','unknown_lesson'].includes(message)?message:'storage_unavailable';return NextResponse.json({error:code},{status:['feature_disabled','storage_unavailable','catalog_stale'].includes(message)?statusFor(error):errorStatus(error),headers:privateHeaders});}
}
export async function GET(request:Request){return bootstrap(request,false)}
export async function POST(request:Request){return bootstrap(request,true)}
export async function DELETE(request:Request){
 try{safeMutation(request);const response=NextResponse.json({ok:true},{headers:privateHeaders});response.cookies.set('pixa_english_session','',{...cookieOptions,maxAge:0});return response}
 catch{return NextResponse.json({error:'forbidden'},{status:403,headers:privateHeaders})}
}
