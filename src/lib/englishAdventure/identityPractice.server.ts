import 'server-only';
import {settingUrl} from '@/app/english-identity/settings';
/** Presentation-only adapter for private owner review. Curriculum and grading stay unchanged. */
export function identityPracticeApp(source:string,lesson:string){
 const code=`
const fitIdentity=()=>{const h=main.offsetHeight;main.style.transform='scale('+Math.min(1,(innerHeight-8)/Math.max(h,1))+')';main.style.transformOrigin='top center';document.body.style.overflow='hidden'};new ResizeObserver(fitIdentity).observe(main);addEventListener('resize',fitIdentity);
const identityStages=new Map();let identityAttempt=null,identityFurthest=0;

// The activity's own sound waits for Leo's line, so the child hears what to do
// before the word, not on top of it. If the page does not answer in time the
// activity plays anyway: a stuck button is worse than a line out of order.
let identityHold=false,identityTimer=null;
const identitySpeak=speak;
speak=function(text,onDone){
 if(!identityHold)return identitySpeak(text,onDone);
 identityHold=false;
 const fire=()=>{if(identityTimer){clearTimeout(identityTimer);identityTimer=null}window.removeEventListener('message',identityGo);identitySpeak(text,onDone)};
 const identityGo=(e)=>{if(e.origin===location.origin&&e.data&&e.data.type==='pixa-audio-go')fire()};
 window.addEventListener('message',identityGo);
 identityTimer=setTimeout(fire,3000);
 try{window.parent.postMessage({type:'pixa-wants-audio'},location.origin)}catch(err){}
 return true;
};
const identityRender=renderTask;
renderTask=function(){
 identityHold=true;
 if(identityAttempt!==attempt?.attemptId){identityAttempt=attempt?.attemptId;identityStages.clear();identityFurthest=0;}
 identityFurthest=Math.max(identityFurthest,state.index);
 if(!identityStages.has(state.index))identityStages.set(state.index,{state:structuredClone(state),attempt:structuredClone(attempt),result:structuredClone(serverResult),record:structuredClone(practiceAttempts.get(attempt.attemptId))});
 identityRender();window.parent.postMessage({type:'pixa-stage',index:state.index,total:state.lesson.tasks.length,furthest:identityFurthest,kind:(state.lesson.tasks[state.index]||{}).type||''},location.origin);
 // Every stage asks for Leo's line, not only the stages that make their own
 // sound. The request used to come from inside the player's own speak(), so a
 // stage with no audio of its own - recording the word, choosing the word - ran
 // without him. The parent page answers with pixa-audio-go; a stage that never
 // calls speak simply ignores it.
 try{window.parent.postMessage({type:'pixa-wants-audio',index:state.index,kind:(state.lesson.tasks[state.index]||{}).type||''},location.origin)}catch(err){}
};
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||state.pending)return;
 if(e.data?.type==='pixa-stage-go'){const ix=state.index+e.data.delta,s=identityStages.get(ix);if(!s||ix<0||ix>identityFurthest)return;stopAudio();state=structuredClone(s.state);attempt=structuredClone(s.attempt);serverResult=structuredClone(s.result);practiceAttempts.set(attempt.attemptId,structuredClone(s.record));renderTask();heading()}
});
queueMicrotask(()=>overview(${JSON.stringify(lesson)}));
`;
 return source.replace("$('#settings').onclick",code+"\n$('#settings').onclick");
}
export function identityMemberApp(source:string,lesson:string){
 const code=`
const fitIdentity=()=>{const h=main.offsetHeight;main.style.transform='scale('+Math.min(1,(innerHeight-8)/Math.max(h,1))+')';main.style.transformOrigin='top center';document.body.style.overflow='hidden'};new ResizeObserver(fitIdentity).observe(main);addEventListener('resize',fitIdentity);
const identityStages=new Map();let identityAttempt=null,identityFurthest=0;

// The activity's own sound waits for Leo's line, so the child hears what to do
// before the word, not on top of it. If the page does not answer in time the
// activity plays anyway: a stuck button is worse than a line out of order.
const identityRender=renderTask;
renderTask=function(){
 identityHold=true;
 if(identityAttempt!==attempt?.attemptId){identityAttempt=attempt?.attemptId;identityStages.clear();identityFurthest=0;}
 identityFurthest=Math.max(identityFurthest,state.index);
 if(!identityStages.has(state.index))identityStages.set(state.index,{state:structuredClone(state),attempt:structuredClone(attempt),result:structuredClone(serverResult)});
 identityRender();window.parent.postMessage({type:'pixa-stage',index:state.index,total:state.lesson.tasks.length,furthest:identityFurthest,kind:(state.lesson.tasks[state.index]||{}).type||''},location.origin);
};
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||state.pending)return;
 if(false&&e.data?.type==='pixa-stage-go'){const ix=state.index+e.data.delta,s=identityStages.get(ix);if(!s||ix<0||ix>identityFurthest)return;stopAudio();state=structuredClone(s.state);attempt=structuredClone(s.attempt);serverResult=structuredClone(s.result);renderTask();heading()}
});
let identityReady=false;renderMap=function(){if(identityReady)window.parent.postMessage({type:'pixa-exit'},location.origin)};
setTimeout(()=>{identityReady=true},4000);
queueMicrotask(()=>overview(${JSON.stringify(lesson)}));
`;
 return source.replace("$('#settings').onclick",code+"\n$('#settings').onclick");
}
export function identityPracticeStyles(map:string,lesson:string){const bg=settingUrl(lesson);return `
html,body{min-height:100%;margin:0;background:transparent!important}body{padding:0!important}body>header,body>footer,#practice-banner,.stage-navigation,.game-toolbar,.progress-track,.lion-guide,.intro-postcard,.lesson-intro>.back,.practice-map-nav{display:none!important}#main{padding:8px!important;max-width:1100px;margin:auto}.lesson-intro{padding:8px!important}.intro-grid{display:block!important}.intro-grid h1{font-size:25px;margin:4px 0}.intro-grid h2{font-size:20px;margin:4px 0}.intro-grid p{margin:6px 0}.game{padding:0!important}.game-world{background:transparent!important;box-shadow:none;border:0;display:flex;flex-direction:column;gap:12px}.game-question{padding:16px!important;border:1px solid #d7bb72!important;border-radius:24px;background:#121d32ed!important}.game-question h1{font-size:24px!important}.lion-task{display:none}.play-area{border:1px solid #d7bb7280!important;border-radius:24px!important;background:linear-gradient(#122238e8,#122238ee),url('${bg}') center/cover!important;min-height:190px!important;padding:16px!important}.feedback{background:#121d32ed!important;margin:0!important;padding:14px!important;border-radius:20px}.phrasebook{margin:12px 0!important;padding:14px!important;background:#121d32ed!important}.vocab{border:1px solid #e1bc7780!important;border-radius:18px!important;background:linear-gradient(145deg,#2a3750,#102332)!important;box-shadow:0 5px 0 #081321!important}.vocab span{color:#fff0cf!important}.choice,.word,.discovery-card{border-radius:18px!important;border-color:#d4b474!important}.lion-feedback svg,.result-lion svg{display:none}.lion-feedback:before{content:'';display:block;width:45px;height:45px;background:url('/api/english-adventure/identity-art/leo-logo.webp') center/cover;border-radius:50%}.result{padding:18px;background:#121d32ed;border:1px solid #d7bb72;border-radius:24px}@media(min-width:850px){.game-world{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);align-items:center}.feedback{grid-column:1/-1}.play-area{max-height:none}.dressed-explorer{height:110px!important;width:110px!important}.scene-illustration{height:55px!important;width:80px!important}.dressing-stage{width:110px!important}.scene-choice{padding:6px!important;min-height:60px}.scene-choice svg{max-height:70px}.scene-choices{gap:6px}.game-question{align-self:stretch;display:flex;flex-direction:column;justify-content:center}.feedback{min-height:45px!important}.play-area{min-height:180px!important}.discovery-item svg,.discovery-item img{max-height:70px}.furniture-world,.room-dollhouse{min-height:220px!important}.packing-stage,.classroom-stage{min-height:130px!important;max-height:180px}.position-scene{transform:scale(.75);margin:-35px auto;width:100%}}.scene-choices button img,.discovery-card img{object-fit:contain}.body-game{max-width:300px;margin:auto}@media(max-width:600px){.game-question h1{font-size:20px!important}.game-question{padding:14px!important}.play-area{padding:12px!important}.choice{min-height:48px}.game-world{gap:8px}.vocab-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}`}
