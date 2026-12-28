import 'server-only';
import {withTeaching} from './teaching.server';
import {advancedMaps,advancedApp,advancedStyles,illustratedMapStyles} from './advanced.server';
import {mapOneLessons,mapOneApp,mapOneStyles} from './mapOne.server';
import {mapTwoApp,mapTwoStyles,mapTwoCurriculum} from './mapTwo.server';
import {sequenceLessons,marketProfile} from './marketProfile';
import {allLessons} from './curriculum.server';

/** Saved-progress (member) variant of the English iframe. Same curated apps as the owner preview,
 * without the preview-only no-save rewrites. All grading and progress live in the shared server plan. */
export const MAP_IDS=['1','2','3','4','5','6'] as const;
export type MapId=typeof MAP_IDS[number];
export function isMapId(value:string):value is MapId{return (MAP_IDS as readonly string[]).includes(value)}
/**
 * RETIRED LESSONS: the five-station curriculum that came before the ministry's
 * books (hello, numbers, family, colours, body). They are not the book's units,
 * so they are out of what a visitor can reach, the same way the discovery-world
 * drafts went. The lessons, their data and their art stay in the repo.
 */
export const RETIRED_LESSONS=new Set(['hello','numbers','family','colours','body']);
/**
 * The map a lesson belongs to, read off its id: g3u4l1 is Grade 3's, u1l1 is map 1's.
 *
 * One map per grade means the map a caller asked for and the map a lesson lives on are
 * two different things, and narrowing a map changes what the old fallback served. This
 * is the single place that answers the first question, so no route has to guess.
 */
export function mapIdOfLesson(id:string):MapId|null{
 const m=/^g([1-6])u/.exec(id);
 if(m)return m[1] as MapId;
 return id==='u1l1'?'1':null;
}
/**
 * A lesson with its teaching applied, looked up on the map that owns it first and on the
 * requested map second. A lesson id asked for against the wrong map used to fall through
 * to the raw curriculum entry - no Leo, no teaching cards - which is what every grade door
 * was serving from 90f6692 until this. Never return a lesson without its teaching.
 */
/**
 * The five lessons that came before the ministry's books. They are in no map, but 'hello'
 * is the guest demo and the rest are deep links that must keep answering, so they are
 * resolved here by name. This is the only way a lesson outside a map is served: a general
 * raw fallback underneath every lesson id is what served the book's pages with no Leo.
 */
export function legacyLesson(id:string):any|undefined{
 if(!RETIRED_LESSONS.has(id))return undefined;
 const raw=allLessons.find((l:any)=>l.id===id);
 return raw?withTeaching(raw):undefined;
}
export function lessonFor(id:string,mapId:MapId):any|undefined{
 const own=mapIdOfLesson(id);
 if(own&&own!==mapId){const found=mapLessons(own).find((l:any)=>l.id===id);if(found)return found}
 return mapLessons(mapId).find((l:any)=>l.id===id);
}
export function mapLessons(mapId:MapId):any[]{
 // One map per grade: the map id IS the grade. Grade 1 opens with the hand-written door lesson
 // u1l1 and continues with the book's units 2 to 12; every other grade is its book's twelve units.
 // The map used to carry all sixty lessons of all five grades, so a child saw twelve pins in front
 // of five grades' worth of work and the rest was reachable only through a next-stop button.
 const grade='g'+mapId+'u';
 const base:any[]=allLessons.filter((l:any)=>l.id.startsWith(grade)||(mapId==='1'&&l.id==='u1l1'));
 // The teaching order is the market's, not the file's: one profile per market
 // names the order, so the same lessons can be sequenced differently without
 // touching the player.
 return sequenceLessons(base, marketProfile(process.env.PIXA_MARKET)).filter(l=>!RETIRED_LESSONS.has(l.id)).map(withTeaching);
}
/** The lesson payload a signed-in learner may see: no answers. */
export function publicLesson<T extends {tasks:any[]}>(lesson:T){return {...lesson,tasks:lesson.tasks.map(({answer,...task}:any)=>task)}}
export function mapSummary(){return MAP_IDS.map(id=>({id,lessons:mapLessons(id).map((l:any)=>l.id as string)}))}

const memberNavigationStyles='\n.practice-map-nav{display:block!important;direction:rtl;padding:18px 24px;background:#15353d}.practice-map-nav p{display:block;width:100%;margin:0 0 12px;color:#e9d4a5}.practice-map-nav>div{display:flex;width:100%;flex-wrap:wrap;gap:10px}.practice-map-nav a,.practice-map-nav span.map-locked{display:block;text-decoration:none;color:#fff0c9;border:1px solid #92b9b6;padding:12px 15px;min-height:44px;border-radius:12px;font:bold 14px Arial;background:#224854}.practice-map-nav a[aria-current=page]{background:#edc779;color:#173b43;border-color:#ffe3a1}.practice-map-nav span.map-locked{opacity:.6;border-style:dashed}.sentence-track .word:disabled{visibility:visible;opacity:1}.game-world.solved .play-area button:disabled{opacity:1}';
// Card design for member task cards: German reference card (purple glass, white answer choices, green verify). Colours only; each task's own layout and art are untouched.
const memberCardStyles=`
.game-world{background:linear-gradient(135deg,rgba(30,20,80,.95),rgba(20,15,60,.98));border:2px solid rgba(139,92,246,.4);border-radius:32px;box-shadow:0 20px 60px rgba(76,29,149,.45),inset 0 2px 20px rgba(255,255,255,.06)}
.game-question{background:rgba(255,255,255,.04)}
.game-question .eyebrow{display:inline-block;background:#fff;color:#1e1b4b;border-radius:999px;padding:4px 14px;font-weight:bold}
.answer{background:#fff;color:#1e1b4b;border:2px solid #fff;border-bottom:4px solid #c4b5fd;border-radius:18px}
.primary,.feedback .primary{background:linear-gradient(#58cc02,#4aa802);color:#fff;border:1px solid #7ee02a;border-radius:16px;box-shadow:0 4px 0 #3b8a02}
.feedback{background:rgba(20,15,60,.92);border-top:1px solid rgba(255,255,255,.18)}
.feedback.success{background:rgba(22,101,52,.45)}
.scene-choice{background:#fff!important;color:#1e1b4b!important;border:2px solid #fff!important;border-bottom:4px solid #c4b5fd!important}
.vocab,.lion-guide,.map-progress{background:rgba(30,20,80,.9)!important;border:1px solid rgba(139,92,246,.4)!important;color:#fff}
.vocab small,.lion-guide p,.lion-guide small{color:#e9e1ff!important}
.word{background:#fff!important;color:#1e1b4b!important;border-color:#fff!important;border-bottom-color:#c4b5fd!important}
.word.placed{background:#dcfce7!important}
.body-target{background:rgba(30,20,80,.92)!important;border-color:#c4b5fd!important;color:#fff!important}
.discovery-card{background:linear-gradient(135deg,rgba(30,20,80,.95),rgba(20,15,60,.98))!important;border-color:rgba(139,92,246,.4)!important}
@media(max-width:700px){.game-world{background:rgba(20,15,55,.55);backdrop-filter:blur(30px) saturate(180%);-webkit-backdrop-filter:blur(30px) saturate(180%);border:1px solid rgba(255,255,255,.2);border-radius:24px}}
`;
export function memberStyles(mapId:MapId){
 let css='';
 if(mapId==='2')css=mapTwoStyles;
 else if(mapId==='1')css=mapTwoStyles+mapOneStyles+illustratedMapStyles('1');
 else css=advancedStyles+illustratedMapStyles(mapId);
 return css+memberNavigationStyles+memberCardStyles;
}

const MAP_NAMES=['جزيرة البدايات','بيت الاكتشافات','الحديقة الحية','مدينة الرحلات','مهرجان الحكايات','أرض الكنوز'];
export function mapName(id:string){return MAP_NAMES[Number(id)-1]||MAP_NAMES[0]}

function must(app:string,from:string,to:string){if(!app.includes(from))throw new Error('member_ui_version_mismatch');return app.replace(from,to)}

// Hand the lesson to the page that owns this map instead of navigating away.
// The child's tap then keeps its audio permission: the same document opens the
// lesson, so the guide speaks with no further touch. If the page does not answer
// (an older cached shell, a frame that is not embedded), we navigate exactly as
// before, so a stale shell can never leave a child on a dead button.
const START_LESSON_JS=`function startLesson(flow){var go=function(){location.href='/english-adventure?flow='+flow+'&map='+MAP_ID};var parentWin=null;try{parentWin=window.parent}catch(e){parentWin=null}if(!parentWin||parentWin===window){go();return}var done=false;var timer=null;var ok=function(e){if(e&&e.data&&e.data.type==='pixa:lesson-mounted'){done=true;window.removeEventListener('message',ok);if(timer)clearTimeout(timer)}};window.addEventListener('message',ok);timer=setTimeout(function(){window.removeEventListener('message',ok);if(!done)go()},700);try{parentWin.postMessage({type:'pixa:start-lesson',flow:flow,map:MAP_ID},location.origin)}catch(e){window.removeEventListener('message',ok);if(timer)clearTimeout(timer);go()}}\n`;

export function memberApp(source:string,mapId:MapId){
 let app=mapId==='1'?mapOneApp(source,true):mapId==='2'?mapTwoApp(source,true):advancedApp(source,mapId,true);
 // Module and asset URLs: owner preview flags are not used by learners.
 app=app.replaceAll('practice=1&map=','map=').replaceAll('?practice=1','');
 // The lesson opens in this page, not by a full navigation, when the page answers.
 app=app.replaceAll("location.href='/english-adventure?flow=letters&map='+MAP_ID;","startLesson('letters');")
       .replaceAll("location.href='/english-adventure?flow=numbers&map='+MAP_ID;","startLesson('numbers');");
 // The two rewrites above are best-effort string surgery on the map app's own markup, so they
 // can stop matching without anything throwing. The warning below fires on the case that
 // actually matters: the app still carries a full navigation to a flow page and the bridge did
 // not take, which means a lesson tap would leave the document and lose the child's audio
 // permission. It is checked against `source`, because the code injected further down carries
 // that same literal on purpose (the specialised letters and numbers handoff).
 //
 // It must not fire merely because nothing matched. The map app now opens a lesson in its own
 // document (`overview(id)` renders the lesson and its cards in place), so there is no flow
 // navigation left to convert and the bridge is unused: the child keeps the tap either way.
 // This used to warn on every single page load for that reason, and a warning that is always
 // on is a warning nobody reads.
 const flowNavigation=/location\.href=['"]\/english-adventure\?flow=(?:letters|numbers)/;
 if(flowNavigation.test(source))console.warn('member_ui_version_mismatch: the map app navigates to a flow page and the in-page bridge did not take; the lesson will open with a full navigation');
 // Unlocking comes from the server's allowed list, not from local completion.
 app=app.replaceAll("!initial.admin&&lessons.slice(0,i).some(p=>!saved.done.includes(p.id))","!(initial.allowed||[]).includes(l.id)");
 app=must(app,"if(!initial.admin&&allLessons.slice(0,ix).some(l=>!saved.done.includes(l.id))){","if(!(initial.allowed||[]).includes(id)){");
 // Start: resume from the server cursor, never from local state. Specialized phases run in their own screens.
 app=must(app,"attempt=await api('attempt',{action:'begin',lessonId:l.id});serverResult=null;renderTask()",
  "attempt=await api('attempt',{action:'begin',lessonId:l.id});serverResult=null;{const all=(typeof fullLesson!=='undefined'?fullLesson:l);const stage=attempt.stage||null;if(stage&&String(stage).startsWith('en-alpha:')){location.href='/english-adventure?flow=letters&map='+MAP_ID;return}if(stage&&String(stage).startsWith('en-number:')){location.href='/english-adventure?flow=numbers&map='+MAP_ID;return}const here=l.tasks.findIndex(t=>t.id===stage);if(stage&&here<0){const target=all.tasks.find(t=>t.id===stage),ch=target&&all.chapters?.find(c=>c.taskIds.includes(target.id));if(ch){overview(id,ch.id);notice('كمّل من مكانك','الفصل ده هو اللي جاي في رحلتك. المحطة بتتفتح بالترتيب.')}else notice('الرحلة محتاجة تتفتح من الأول','ارجع للخريطة وابدأ المحطة تاني.');return}if(!stage){renderMap();notice('المحطة خلصت','ارجع للخريطة وكمّل المحطة اللي بعدها، أو العب المحطة تاني.');return}state.index=here}renderTask()");
 // After the last task of a chapter, continue to the next chapter until the server says the lesson is done.
 app=must(app,"if(state.index>=l.tasks.length)finish();else {renderTask();heading()}","if(state.index>=l.tasks.length)afterTasks();else {renderTask();heading()}");
 app=must(app,"function finish(){","async function afterTasks(){const l=state.lesson;const done=serverResult?.complete===true;try{const b=await api('bootstrap');initial.allowed=b.allowed||[];saved.done=b.completed||[]}catch{}if(!done&&serverResult?.stage){const nextId=serverResult.stage;const lesson=await api('lesson?id='+encodeURIComponent(l.id)).catch(()=>null);const ch=lesson?.chapters?.find(c=>c.taskIds.includes(nextId));if(ch&&!l.tasks.some(t=>t.id===nextId)){overview(l.id,ch.id);return}}finish()}\nfunction finish(){");
 app="const MAP_ID='"+mapId+"';\n"+START_LESSON_JS+app;
 // The lesson payload is resolved per map; without it the server reads map 1 and rejects every other map's lesson.
 if(!app.includes("api('lesson?id='+encodeURIComponent(id))"))throw new Error('member_ui_version_mismatch');
 app=app.replaceAll("api('lesson?id='+encodeURIComponent(id))","api('lesson?id='+encodeURIComponent(id)+'&map='+MAP_ID)").replaceAll("api('lesson?id='+encodeURIComponent(l.id))","api('lesson?id='+encodeURIComponent(l.id)+'&map='+MAP_ID)");
 // Server-confirmed save: the iframe never marks a lesson complete locally.
 app=app.replace("if(passed&&!saved.done.includes(l.id))saved.done.push(l.id);","");
 // Map switcher for learners: only maps the server has opened are links.
 const names=JSON.stringify(MAP_NAMES);
 app=must(app,"main.querySelectorAll('[data-lesson]').forEach","{const mapNav=document.createElement('nav');mapNav.className='practice-map-nav';mapNav.setAttribute('aria-label','خرائط الإنجليزية الست');const open=new Set((initial.maps||[]).filter(m=>m.open).map(m=>m.id));mapNav.innerHTML='<p>اختار عالم الاستكشاف</p><div>'+"+names+".map((name,i)=>{const id=String(i+1);return open.has(id)?'<a href=\"/api/english-adventure/play?map='+id+'\" target=\"_self\" aria-current=\"'+(id===MAP_ID?'page':'false')+'\">'+name+'</a>':'<span class=\"map-locked\" role=\"link\" aria-disabled=\"true\">'+name+' · مقفولة</span>'}).join('')+'</div>';main.querySelector('.map-intro').before(mapNav)}main.querySelectorAll('[data-lesson]').forEach");
 // Wording: progress is saved for learners.
 app=app.replaceAll('دي معاينة خاصة للأدمن من غير حفظ أو مكافآت.','التقدّم بيتحفظ على حسابك بعد اكتمال كل محطة.').replaceAll('دي معاينة خاصة للخريطة الثانية، مش تسليم المنهج كله.','').replaceAll('باقي خرائط الإنجليزية والفرنسية والإيطالية مش موجودة في الإصدار ده.','');
 // A session that has expired must not be a dead end. The app's own notice told the person to
 // "go back and sign in without closing the background" and offered a single «تمام» button, so
 // there was no way to follow its advice: the one control dismissed the message. Both paths now
 // carry a real link to the sign-in page, and the words say what to press.
 // The app showed one sentence for every failed call - «حسابك أو الحفظ غير متاح، سجّل الدخول
 // تاني» - so a 403 "this account may not save" and a 409 "the lesson moved on" both read as a
 // dead session, and the person signed in again for nothing. Each status now says what it means,
 // and anything unrecognised says its own code rather than inventing a cause.
 app=must(app,"if(!response.ok)throw new Error('حسابك أو الحفظ غير متاح. ارجع وسجّل الدخول تاني، من غير ما تقفل الخطوة دي.');",
  "if(!response.ok){let code='';try{const b=await response.json();code=(b&&b.error)||''}catch(e){}const say={unauthenticated:'جلستك انتهت. اضغط <a class=\\\"primary\\\" href=\\\"/login\\\" style=\\\"display:block;margin-top:14px;text-align:center\\\">تسجيل الدخول</a>',forbidden:'الحساب ده مش مسموح له بالخطوة دي: الدرس مش مفتوح على الحساب، أو الوضع ده مش بيسمح بالحفظ.',lesson_locked:'المحطة دي مقفولة على حسابك. ارجع للخريطة وكمّل اللي قبلها.',feature_disabled:'الحفظ مش متاح على النسخة دي دلوقتي.',catalog_stale:'المنهج اتحدّث بعد ما فتحت الدرس. اعمل تحديث للصفحة وارجع لنفس الدرس.',revision_conflict:'حصل تعارض في الحفظ. ارجع للخريطة وافتح المحطة تاني.',attempt_expired:'الجلسة دي خلص وقتها. ارجع للخريطة وافتح المحطة تاني.'};throw new Error(say[code]||('الخطوة دي متحفظتش ('+(code||('HTTP '+response.status))+').'))}");
 app=must(app,"document.querySelector('#main').textContent='الدخول أو الحفظ مش متاح. ارجع للمنصة وسجّل الدخول تاني.'",
  "document.querySelector('#main').innerHTML='<p>الدخول أو الحفظ مش متاح. <a href=\"/login\" style=\"display:inline-block;margin-top:10px\">سجّل الدخول</a> وارجع لنفس الرابط.</p>'");
 return app;
}
