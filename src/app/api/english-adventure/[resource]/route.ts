import {identityPracticeApp,identityMemberApp,identityPracticeStyles} from '@/lib/englishAdventure/identityPractice.server';
import {practiceNavigation,navigationStyles} from '@/lib/englishAdventure/navigation.server';
import {bundledAudio,audioPhrases} from '@/lib/englishAdventure/audio.server';
import {advancedMaps,advancedApp,advancedStyles,illustratedMapStyles} from '@/lib/englishAdventure/advanced.server';
import {mapOneLessons,mapOneApp,mapOneStyles,mapOneModules} from '@/lib/englishAdventure/mapOne.server';
import {mapTwoApp,mapTwoStyles,mapTwoCurriculum,mapTwoResources,mapTwoModules} from '@/lib/englishAdventure/mapTwo.server';
import {NextResponse} from 'next/server';
import {ownerPracticeApp} from '@/lib/englishAdventure/practice.server';
import {englishResources} from '@/lib/englishAdventure/resources.server';
import {identity,database,privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import {lessonAccess} from '@/lib/englishAdventure/access';
import {allLessons,palette} from '@/lib/englishAdventure/curriculum.server';
import {memberApp,memberStyles,mapLessons,lessonFor,legacyLesson,mapName,publicLesson,isMapId} from '@/lib/englishAdventure/member.server';
import {unitMapApp,unitMapStyles} from '@/lib/englishAdventure/unitMap.server';
import {enabled,bootstrapFor,statusFor} from '@/lib/adventure/server';
export const runtime='nodejs';
export async function GET(request:Request,{params}:{params:Promise<{resource:string}>}){
 try{const {resource}=await params;const q=new URL(request.url).searchParams;/* QA only: a build that sets PIXA_QA_UNLOCK and is called with the matching cookie may open a locked lesson in practice mode, so a change to it can be looked at. Absent the flag this is always false. */const qaSecret=process.env.PIXA_QA_UNLOCK==='1'?(process.env.PIXA_QA_UNLOCK_TOKEN||''):'';const qaOk=!!qaSecret&&(request.headers.get('cookie')||'').split(/;\s*/).some(c=>c==='pixa-qa='+qaSecret);let actor:any=null;let guest=false;const staticOnly=['app','style','play','curriculum','audio','journey','mechanics','garden','scenes','speech','device-audio'].includes(resource);
 try{({actor}=await identity(request))}catch(e){const anon=e instanceof Error&&e.message==='unauthenticated';
  if(qaOk){/* no session needed for a QA read */}
  /* Code is not data: the player's own modules load for anyone, so a page that was allowed to open
     can finish loading. Lesson content, the bootstrap and the attempt still need the guest flag. */
  else if(anon&&staticOnly&&resource!=='play')guest=false;
  else if(anon&&(q.get('guest')==='1'||q.get('practice')==='1')&&process.env.VERCEL_ENV!=='production')guest=true;
  else throw e}const practice=q.get('practice')==='1'||guest;if(!guest&&practice&&!qaOk&&!actor?.isAdmin&&!staticOnly)throw new Error('forbidden');
 /* RETIRED MAPS 2-5: the five-unit drafts that are not the ministry's books are out of what a visitor
    can reach. The code and the art stay in the repo; the map id is pinned to the one ministry-matched
    map, so a bookmarked or hand-edited ?map=3 opens map 1 instead of a lesson the school does not teach. */
 const requestedMap=q.get('map')||'1';const mapId=(isMapId(requestedMap)?requestedMap:'1');if(!isMapId(mapId))throw new Error('unknown_lesson');if(guest&&mapId!=='1')throw new Error('forbidden');const member=!practice;if(member)enabled();const advanced=Object.hasOwn(advancedMaps,mapId)?advancedMaps[mapId as keyof typeof advancedMaps]:null;const second:boolean=false; /* retired maps 2-5: the discovery-world draft never serves */const selectedLessons:any[]=mapLessons(mapId);
 if(['journey','mechanics','speech','garden','scenes','device-audio'].includes(resource)){let code=resource==='device-audio'?mapTwoModules.deviceAudio:resource==='journey'?mapOneModules.journey:resource==='mechanics'?mapTwoModules.source:resource==='garden'?mapTwoModules.garden:resource==='scenes'?mapTwoModules.scenes:mapTwoModules.speech;
 // Modules are served identically in both modes, so a hard-coded practice flag inside one of them
 // is only ever a way to break the member import graph (a learner gets 403 on it).
 if(!practice)code=code.replaceAll('?practice=1&map=','map=').replaceAll('&practice=1','').replaceAll('?practice=1','');
 return new Response(code,{headers:{...privateHeaders,'Content-Type':'text/javascript; charset=utf-8'}});}
 if(resource==='curriculum'){const lessons=selectedLessons.map(({tasks,...lesson})=>({...lesson,tasks:[]}));return new Response('export const lessons='+JSON.stringify(lessons)+';export const allLessons=lessons;export const palette='+JSON.stringify(palette)+';',{headers:{...privateHeaders,'Content-Type':'text/javascript; charset=utf-8'}})}
 if(resource==='lesson'){
 const id=new URL(request.url).searchParams.get('id')||'';
 const lesson=lessonFor(id,mapId)||legacyLesson(id);if(!lesson)throw new Error('unknown_lesson');
 if(practice)return Response.json(lesson,{headers:privateHeaders});
 // Learners: content only for lessons the server has opened for this account; answers never leave the server.
 // The owner reads the lesson as a preview: content only, no answers, nothing saved.
 if(actor.isAdmin)return Response.json(publicLesson(lesson),{headers:privateHeaders});
 const state=await bootstrapFor(actor.id,false,'en');if(!state.allowed.includes(id))throw new Error('lesson_locked');
 return Response.json(publicLesson(lesson),{headers:privateHeaders});
 }
 if(resource==='audio')return new Response('export const audioFiles='+JSON.stringify(bundledAudio)+';export const audioPhrases='+JSON.stringify(audioPhrases)+';',{headers:{...privateHeaders,'Content-Type':'text/javascript; charset=utf-8'}});
 if(member&&resource==='play'&&new URL(request.url).searchParams.get('identity')!=='1')return new Response('Not found',{status:404,headers:privateHeaders});
 if(!['app','style','play'].includes(resource))return new Response('Not found',{status:404,headers:privateHeaders});
 let text=englishResources.ui[resource as 'app'|'style'|'play'];
 /* A guest page must ask for its own module and stylesheet as a guest, or the app script answers 401 before it can run. */

 if(member&&resource==='app')text=memberApp(text,mapId);
 if(practice&&resource==='app')text=(advanced?advancedApp(text,mapId as keyof typeof advancedMaps):second?mapTwoApp(text):mapOneApp(text)).replace("'./audio'","'./audio?practice=1'").replace("'./curriculum'","'./curriculum?practice=1'");
 /* A visitor with no session plays the same lesson: its calls carry guest=1 so the bootstrap and the
    attempt answer from the repository instead of the database. Nothing is saved. */
  if(practice&&guest&&resource==='app')text=text.replaceAll("?practice=1'","?practice=1&guest=1'");
 if(practice&&guest&&resource==='app')text=text.replace("'/api/english-adventure/'+path","'/api/english-adventure/'+path+(path.indexOf('?')<0?'?':'&')+'guest=1'");
 if(practice&&advanced&&resource==='style')text+=advancedStyles+illustratedMapStyles(mapId);else if(practice&&second&&resource==='style')text+=mapTwoStyles;else if(practice&&resource==='style')text+=mapTwoStyles+mapOneStyles+illustratedMapStyles('1');
 if(practice&&resource==='style')text+='\n.practice-map-nav{display:block!important;direction:rtl;padding:18px 24px;background:#15353d}.practice-map-nav p{display:block;width:100%;margin:0 0 12px;color:#e9d4a5}.practice-map-nav>div{display:flex;width:100%;flex-wrap:wrap;gap:10px}.practice-map-nav a{display:block;text-decoration:none;color:#fff0c9;border:1px solid #92b9b6;padding:12px 15px;min-height:44px;border-radius:12px;font:bold 14px Arial;background:#224854}.practice-map-nav a[aria-current=page]{background:#edc779;color:#173b43;border-color:#ffe3a1}.sentence-track .word:disabled{visibility:visible;opacity:1}.game-world.solved .play-area button:disabled{opacity:1}';
 if(practice&&resource==='app')text=practiceNavigation(text);
 if(practice&&resource==='style')text+=navigationStyles;
 const identityMode=new URL(request.url).searchParams.get('identity')==='1';const identityLesson=new URL(request.url).searchParams.get('lesson')||'';
 if(identityMode&&!lessonFor(identityLesson,mapId)&&!legacyLesson(identityLesson))throw Error('unknown_lesson');
 if(identityMode&&resource==='app')text=practice?identityPracticeApp(text,identityLesson):identityMemberApp(text,identityLesson);
 /* Map 1 opens on the unit map: the illustrated world, one point per landmark, unit 1 open. */
 if(resource==='app'&&!identityMode)text=unitMapApp(text,mapName(mapId));
 /* QA harness only (flag + exact cookie): answer the player's save call locally so a locked lesson can be looked at without a real account. Nothing is written, nothing leaves the page. Absent the flag this branch cannot run. */
 if(qaOk&&practice&&identityMode&&resource==='app')text=text.replace("if(!initial.admin&&allLessons.slice(0,ix).some(l=>!saved.done.includes(l.id))){notice('المحطة مقفولة','كمّل المحطات اللي قبلها بالترتيب.');return}","/* QA harness: no station lock */");
 /* QA harness only (flag + exact cookie): a recogniser that answers with the card's own word, so the recording card can run its whole flow - mic, record, recognise, grade - in a browser that has no speech service. Never in production: this branch cannot run without the flag and the exact cookie. */
 /* Removed: the fake recogniser and the fake microphone. They made every recording card
    pass with no microphone and no sound, which is a lie to the child and teaches nothing.
    A card that cannot hear now says so and offers «كمّل» without praise or points. */
 /* QA harness only (flag + exact cookie): a microphone that always answers, so the recording cards can be walked. It is a silent tone, never a device, and it exists only in this build. */
 /* Removed: the fake recogniser and the fake microphone. They made every recording card
    pass with no microphone and no sound, which is a lie to the child and teaches nothing.
    A card that cannot hear now says so and offers «كمّل» without praise or points. */
 if(qaOk&&practice&&identityMode&&resource==='app')text="(()=>{const f=window.fetch.bind(window);window.fetch=(u,o)=>{const s=String(u&&u.url?u.url:u);if(s.includes('bootstrap')||s.includes('attempt'))return Promise.resolve(new Response(JSON.stringify({ok:true,userId:'qa-harness',admin:false,saving:false,version:1,complete:false,finished:false,stage:null,attemptId:'qa-harness',revision:0,best:0,allowed:['hello','numbers','family','colours','body'],completed:['hello','numbers','family','colours','body'],maps:[{id:'1',open:true}]}),{status:200,headers:{'Content-Type':'application/json'}}));return f(u,o)}})();\n"+text;
 if(identityMode&&resource==='style')text+=identityPracticeStyles(mapId,identityLesson);
 if(resource==='style')text=text.replace(/(?<![\w\/.-])assets\//g,'/api/english-adventure/assets/');
 if(member&&resource==='style')text+=memberStyles(mapId);
 if(resource==='style'&&!identityMode)text+=unitMapStyles;
 if(resource==='play')text=text.replace('href="styles.css"','href="style"').replace('src="app.js"','src="app"').replace('لا تحتاج إلى حساب أو تسجيل صوت.','الدخول بحسابك مطلوب. مفيش تسجيل صوت.');
 if(member&&resource==='play'){const extra=identityMode?'&identity=1&lesson='+encodeURIComponent(identityLesson):'';text=text.replace('href="style"','href="style?map='+mapId+extra+'"').replace('src="app"','src="app?map='+mapId+extra+'"');}
 if(practice&&resource==='play')text=text.replace('href="style"','href="style?practice=1&map='+mapId+'"');
 if(practice&&resource==='play')text=text.replaceAll('الخريطة ١','الخريطة '+mapId);
 if(practice&&resource==='play')text=text.replace('src="app"','src="app?practice=1&map='+mapId+'"');
 if(identityMode&&practice&&resource==='play')text=text.replaceAll('practice=1&map='+mapId,'practice=1&map='+mapId+'&identity=1&lesson='+encodeURIComponent(identityLesson));
 /* The guest page asks for its own script and stylesheet as a guest; without the flag those two
    requests answer 401 and the lesson never starts. */
 if(guest&&resource==='play')text=text.replaceAll('?practice=1&map=','?practice=1&guest=1&map=')
  /* The page's other modules are plain script tags; without the flag each of them answers 401 and
     the lesson cannot build its map. */
  .replace(/src="(curriculum|audio|journey|mechanics|garden|scenes|speech|device-audio)"/g,'src="$1?guest=1"');
 return new Response(text,{headers:{...privateHeaders,'Content-Type':resource==='play'?'text/html; charset=utf-8':resource==='style'?'text/css; charset=utf-8':'text/javascript; charset=utf-8','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; connect-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'"}});
 }catch(error){const message=error instanceof Error?error.message:'';return NextResponse.json({error:'sign_in_required'},{status:message==='lesson_locked'||message==='feature_disabled'?statusFor(error):errorStatus(error),headers:privateHeaders})}
}
