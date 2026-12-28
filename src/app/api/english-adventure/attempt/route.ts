import {NextResponse} from 'next/server';
import {identity,privateHeaders,safeMutation} from '@/lib/englishAdventure/server';
import {enabled,beginFor,answerFor,statusFor} from '@/lib/adventure/server';
export const runtime='nodejs';
/** Thin adapter for the English iframe over the shared persistence contract. Verified actor only: user ids,
 * scores and completion never come from the request body. Owner accounts stay on the no-save preview. */
export async function POST(request:Request){
 try{
  enabled();safeMutation(request);
  let actor:any=null;const guestAsk=(new URL(request.url).searchParams.get('guest')==='1'||new URL(request.url).searchParams.get('practice')==='1')&&process.env.VERCEL_ENV!=='production';try{({actor}=await identity(request))}catch(e){if(!guestAsk||!(e instanceof Error)||e.message!=='unauthenticated')throw e;actor={id:'guest',isAdmin:false}}
  if(new URL(request.url).searchParams.get('practice')==='1')throw new Error('forbidden');
  const text=await request.text();if(text.length>4096)throw new Error('invalid_answer');
  let body:any;try{body=JSON.parse(text)}catch{throw new Error('invalid_answer')}
  if(!body||typeof body!=='object'||Array.isArray(body))throw new Error('invalid_answer');
  if(body.action==='begin'){
   const begun=await beginFor(actor.id,actor.isAdmin,'en',body.lessonId);
   return NextResponse.json(begun,{headers:privateHeaders});
  }
  if(body.action==='answer'){
   const result=await answerFor(actor.id,actor.isAdmin,{attemptId:body.attemptId,revision:body.revision,taskId:body.taskId,answer:body.answer,outcome:body.outcome,readingAlternative:body.readingAlternative===true});
   // Same shape the iframe already reads, plus the server's own cursor.
   return NextResponse.json({...result,complete:result.completed===true,finished:result.completed===true||result.stage===null},{headers:privateHeaders});
  }
  throw new Error('invalid_answer');
 }catch(error){return NextResponse.json({error:'answer_not_saved'},{status:statusFor(error),headers:privateHeaders})}
}
