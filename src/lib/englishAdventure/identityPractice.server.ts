import 'server-only';
import {CARD_CSS} from './cardTokens';
import {settingUrl} from '@/app/english-identity/settings';
/** Presentation-only adapter for private owner review. Curriculum and grading stay unchanged. */
export function identityPracticeApp(source:string,lesson:string){
 const code=`
/* No scaling of the page. A transform on an ancestor makes every position:fixed child - the
   lesson's scene, the bars - lay itself out inside the transformed box instead of the viewport,
   which is what put the scene in a letterbox on a wide screen and left the page colour down both
   sides. The lesson lays itself out at every width on its own, so the scale is not needed. */
const fitIdentity=()=>{main.style.transform='none';main.style.transformOrigin='top center';document.body.style.overflow='hidden'};new ResizeObserver(fitIdentity).observe(main);addEventListener('resize',fitIdentity);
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
// The player re-wraps its own renderTask more than once while it boots, so a
// single assignment here gets buried and the stage is never announced. Wrapping
// alone never held: the last wrap the player installs is not ours, and the page
// stayed silent for the whole lesson. So the stage is read from the player's own
// state on a short tick instead, which needs no cooperation from its render.
let identityRender=renderTask;
let identitySaid='';
const identityTell=function(){
 if(identityAttempt!==attempt?.attemptId){identityAttempt=attempt?.attemptId;identityStages.clear();identityFurthest=0;}
 identityFurthest=Math.max(identityFurthest,state.index);
 if(!identityStages.has(state.index))identityStages.set(state.index,{state:structuredClone(state),attempt:structuredClone(attempt),result:structuredClone(serverResult),record:structuredClone(practiceAttempts.get(attempt.attemptId))});
 // Every stage asks for Leo's line, not only the stages that make their own
 // sound. The parent page answers with pixa-audio-go; a stage that never calls
 // speak simply ignores it.
 const identityTask=state.lesson.tasks[state.index]||{};
 const identityKey=state.index+'|'+(identityTask.type||'');
 if(identityKey===identitySaid)return;
 identitySaid=identityKey;
 try{window.parent.postMessage({type:'pixa-stage',index:state.index,total:state.lesson.tasks.length,furthest:identityFurthest,kind:identityTask.type||''},location.origin)}catch(err){}
 // Leo teaches the words this card uses, so the card is the application of what
 // he just said. The words and the question travel with the announcement.
 // The answer is not always a string - a numbers card answers with a digit -
 // and a dropped answer is a card with nothing taught for it.
 const identityWords=[(identityTask.answer??identityTask.text),...(Array.isArray(identityTask.words)?identityTask.words:[]),identityTask.prompt].filter(x=>x!==null&&x!==undefined&&x!=='').map(x=>String(x));
 try{window.parent.postMessage({type:'pixa-wants-audio',index:state.index,kind:identityTask.type||'',words:identityWords,prompt:String(identityTask.prompt||'')},location.origin)}catch(err){}
};
// A card answers: the page needs to know so Leo can praise or correct it before
// the player says anything of its own.
let identityFeedback='';
const identityAnswer=function(){
 const fb=state.feedback||null;
 const key=fb?state.index+'|'+(fb.correct?'right':'wrong'):'';
 if(key===identityFeedback)return;
 if(!key){identityFeedback='';return}
 identityFeedback=key;
 const task=state.lesson.tasks[state.index]||{};
 try{window.parent.postMessage({type:'pixa-feedback',index:state.index,kind:task.type||'',result:fb.correct?'right':'wrong'},location.origin)}catch(err){}
};
// The card the owner approved is the letters lesson's card. Its look is applied
// to the elements directly, with important, because the player's own theme uses
// rules that win over a stylesheet no matter how late it is added.
const identityDress=function(){
 // The player injects its own theme into the head at run time, so the last word
 // has to be a style element added after it, not a stylesheet from the server.
 if(!document.getElementById('identityDress')){
  const st=document.createElement('style');st.id='identityDress';
  st.textContent='.game-world{background:transparent!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important}.answers .answer::after,.answers .answer::before{content:none!important;display:none!important}.answers .answer{justify-content:center!important}.game-question>.tw-badge,.game-question>.badge{display:none!important}';
  document.head.append(st);
 }
 // One surface: the dark panel is the whole card, question and answers together.
 const world=document.querySelector('.game-world');
 if(world){const ws=world.style;ws.setProperty('background','rgba(24,20,58,.86)','important');ws.setProperty('border','1px solid rgba(255,255,255,.14)','important');ws.setProperty('border-radius','28px','important');ws.setProperty('box-shadow','0 18px 50px rgba(0,0,0,.45)','important');ws.setProperty('backdrop-filter','blur(6px)','important')}
 const card=document.querySelector('.game-question');
 if(card){const st=card.style;st.setProperty('background','rgba(24,20,58,.86)','important');st.setProperty('border','1px solid rgba(255,255,255,.14)','important');st.setProperty('border-radius','28px','important');st.setProperty('box-shadow','0 18px 50px rgba(0,0,0,.45)','important');st.setProperty('backdrop-filter','blur(6px)','important');st.setProperty('-webkit-backdrop-filter','blur(6px)','important')}
 // The arrows and the band are the player's own decoration; the approved card has
 // neither, so they are taken out of the tree rather than hidden.
 document.querySelectorAll('.answers .answer').forEach(a=>{
  [...a.querySelectorAll('*')].forEach(n=>{const t=(n.textContent||'').trim();if(t==='→'||t==='←'||t==='›'||t==='»')n.style.setProperty('display','none','important')});
  const st=a.style;st.setProperty('background','#fff','important');st.setProperty('color','#1e1b4b','important');st.setProperty('border','0','important');st.setProperty('border-radius','18px','important');st.setProperty('box-shadow','0 6px 16px rgba(0,0,0,.25)','important');st.setProperty('justify-content','center','important');st.setProperty('font-weight','900','important');
  a.querySelectorAll('.answer-arrow,.arrow,svg').forEach(n=>n.style.setProperty('display','none','important'))});
 // The band and the footer are decoration the approved card does not have.
 document.querySelectorAll('body *').forEach(n=>{const t=(n.textContent||'').trim();
  if((t==='جرب واكتشف'||t==='اسمع واختار'||t.startsWith('خذ وقتك'))&&!n.querySelector('button,input')){
   const block=n.closest('div,p,h1,h2,h3,span')||n;block.style.setProperty('display','none','important')}});
 // One surface, not two: the answers sit straight on the dark panel.
 // One surface, not two: everything between the card and the buttons loses its
 // own frame, however deep the player has nested them.
 const firstAnswer=document.querySelector('.answers .answer');
 let box=firstAnswer&&firstAnswer.parentElement;
 for(let up=0;box&&up<4;up++,box=box.parentElement){
  if(box.classList&&box.classList.contains('game-world'))break;
  const st=box.style;
  st.setProperty('background','transparent','important');st.setProperty('border','0','important');
  st.setProperty('box-shadow','none','important');st.setProperty('padding','0','important');
 }
 const band=document.querySelector('.answers');
 if(band){band.style.setProperty('border','0','important');band.style.setProperty('background','transparent','important')}
 const badge=document.querySelector('.tw-badge');
 if(badge){const st=badge.style;st.setProperty('background','rgba(255,255,255,.95)','important');st.setProperty('color','#1f2937','important');st.setProperty('border','0','important');st.setProperty('border-radius','9999px','important')}
};
const identityWrap=function(){
 identityHold=true;
 identityRender();
 try{identityDress()}catch(err){}
 try{identityTell()}catch(err){}
 try{identityAnswer()}catch(err){}
};
const identityInstall=function(){
 const current=renderTask;
 if(current&&current.identityAnnounced)return;
 const wrapped=function(){current.apply(this,arguments);identityWrap()};
 wrapped.identityAnnounced=true;
 renderTask=wrapped;
};
identityInstall();setTimeout(identityInstall,0);setTimeout(identityInstall,120);setTimeout(identityInstall,600);
setInterval(()=>{try{identityTell();identityAnswer();identityDress()}catch(err){}},250);
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||state.pending)return;
 if(e.data?.type==='pixa-say-go'){const f=window.__pixaSayGo;if(typeof f==='function'){window.__pixaSayGo=null;try{f()}catch(err){}}}
 if(e.data?.type==='pixa-stage-go'){const ix=state.index+e.data.delta,s=identityStages.get(ix);if(!s||ix<0||ix>identityFurthest)return;stopAudio();state=structuredClone(s.state);attempt=structuredClone(s.attempt);serverResult=structuredClone(s.result);practiceAttempts.set(attempt.attemptId,structuredClone(s.record));renderTask();heading()}
});
/* The lesson opens on its first card. overview() draws the lesson's own intro with its start
   button; the child has already chosen the lesson, so the button is pressed for him and no screen
   stands between the map and the card. */
queueMicrotask(()=>{overview(${JSON.stringify(lesson)});var _s=document.querySelector('#start');if(_s)_s.click()});
`;
 let wired=code;
 // the picture sits inside the choice card, before the number
 // The choosing card he approved carries the picture above the question and plain
 // word buttons under it: no picture inside a button, no number, no arrow.
 wired=wired.replace('<button class="answer" data-value="${esc(o)}"><span class="answer-number">','<button class="answer" data-value="${esc(o)}"><span class="answer-word">');

 const artScript=`
// ── Every choice card carries the picture of the thing it names ──────────────
// The art is the lessons' own: the body icons the cards already use, the numbers
// art, and the drawn set for the family, the colours and the greetings, all in
// the same flat language as the body icons.
const WORD_ART={
 head:'/card-image/body/1-kopf.webp',eye:'/card-image/body/2-auge.webp',ear:'/card-image/body/3-ohr.webp',
 nose:'/card-image/body/4-nase.webp',mouth:'/card-image/body/5-mund.webp',arm:'/card-image/body/9-arm.webp',
 hand:'/card-image/body/10-hand.webp',leg:'/card-image/body/13-bein.webp',foot:'/card-image/body/15-fuss.webp',
 mother:'/card-image/words/mother.svg',father:'/card-image/words/father.svg',sister:'/card-image/words/sister.svg',
 brother:'/card-image/words/brother.svg',grandmother:'/card-image/words/grandmother.svg',grandfather:'/card-image/words/grandfather.svg',
 baby:'/card-image/words/baby.svg',family:'/card-image/words/family.svg',
 red:'/card-image/words/red.svg',blue:'/card-image/words/blue.svg',green:'/card-image/words/green.svg',
 yellow:'/card-image/words/yellow.svg',black:'/card-image/words/black.svg',white:'/card-image/words/white.svg',
 orange:'/card-image/words/orange.svg',pink:'/card-image/words/pink.svg',
 hello:'/card-image/words/hello.svg',goodbye:'/card-image/words/goodbye.svg',friend:'/card-image/words/friend.svg',
 'hi, nora':'/card-image/words/hi-nora.svg','what is your name':'/card-image/words/what-name.svg',
 'my name is nora':'/card-image/words/my-name-nora.svg',
 // unit 1's classroom words, drawn in the same flat language as the rest
 book:'/card-image/words/book.svg',pen:'/card-image/words/pen.svg',
 bag:'/card-image/words/bag.svg',desk:'/card-image/words/desk.svg',
 one:'/card-image/1.webp',two:'/card-image/2.webp',three:'/card-image/3.webp',four:'/card-image/4.webp',
 five:'/card-image/5.webp',six:'/card-image/6.webp',seven:'/card-image/7.webp',eight:'/card-image/8.webp',
 nine:'/card-image/9.webp',ten:'/card-image/10.webp'
};
const wordArt=w=>{const k=String(w==null?'':w).toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,'').trim();const p=WORD_ART[k];return p?'<img class="answer-art" src="'+p+'" alt="" loading="lazy">':''};`;
 wired=wired+'\n'+artScript;
 return source.replace("$('#settings').onclick",wired+"\n$('#settings').onclick");
}
export function identityMemberApp(source:string,lesson:string){
 const code=`
/* No scaling of the page. A transform on an ancestor makes every position:fixed child - the
   lesson's scene, the bars - lay itself out inside the transformed box instead of the viewport,
   which is what put the scene in a letterbox on a wide screen and left the page colour down both
   sides. The lesson lays itself out at every width on its own, so the scale is not needed. */
const fitIdentity=()=>{main.style.transform='none';main.style.transformOrigin='top center';document.body.style.overflow='hidden'};new ResizeObserver(fitIdentity).observe(main);addEventListener('resize',fitIdentity);
const identityStages=new Map();let identityAttempt=null,identityFurthest=0;

// The activity's own sound waits for Leo's line, so the child hears what to do
// before the word, not on top of it. If the page does not answer in time the
// activity plays anyway: a stuck button is worse than a line out of order.
const identityRender=renderTask;
renderTask=function(){
 /* No hold here: identityHold and the speak wrapper exist only in the practice variant, and this
    line referenced them in the member build, where they are never declared - a ReferenceError on
    the first render, which is what stopped the owner's journey with "identityHold is not defined". */
 if(identityAttempt!==attempt?.attemptId){identityAttempt=attempt?.attemptId;identityStages.clear();identityFurthest=0;}
 identityFurthest=Math.max(identityFurthest,state.index);
 if(!identityStages.has(state.index))identityStages.set(state.index,{state:structuredClone(state),attempt:structuredClone(attempt),result:structuredClone(serverResult)});
 identityRender();window.parent.postMessage({type:'pixa-stage',index:state.index,total:state.lesson.tasks.length,furthest:identityFurthest,kind:(state.lesson.tasks[state.index]||{}).type||''},location.origin);
};
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||state.pending)return;
 if(false&&e.data?.type==='pixa-stage-go'){const ix=state.index+e.data.delta,s=identityStages.get(ix);if(!s||ix<0||ix>identityFurthest)return;stopAudio();state=structuredClone(s.state);attempt=structuredClone(s.attempt);serverResult=structuredClone(s.result);renderTask();heading()}
});
// The member build reads the stage the same way: the player's own state, on a
// tick, because its render function is re-wrapped past any assignment of ours.
let identitySaid='';
const identityTell=function(){
 const task=state.lesson.tasks[state.index]||{};
 const key=state.index+'|'+(task.type||'');
 if(key===identitySaid)return;
 identitySaid=key;
 try{window.parent.postMessage({type:'pixa-stage',index:state.index,total:state.lesson.tasks.length,furthest:state.index,kind:task.type||''},location.origin)}catch(err){}
 const words=[(task.answer??task.text),...(Array.isArray(task.words)?task.words:[]),task.prompt].filter(x=>x!==null&&x!==undefined&&x!=='').map(x=>String(x));
 /* The card speaks for itself now: the teaching client inside this frame runs Leo's line, then the
    word, then its Arabic meaning, one at a time. Asking the page to announce the stage as well put
    two voices on the same card - which is what he heard. The stage itself is still posted, so the
    page keeps its counter. */
};
setInterval(()=>{try{identityTell()}catch(err){}},250);
let identityReady=false;renderMap=function(){if(identityReady)window.parent.postMessage({type:'pixa-exit'},location.origin)};
setTimeout(()=>{identityReady=true},4000);
/* The lesson opens on its first card. overview() draws the lesson's own intro with its start
   button; the child has already chosen the lesson, so the button is pressed for him and no screen
   stands between the map and the card. */
queueMicrotask(()=>{overview(${JSON.stringify(lesson)});var _s=document.querySelector('#start');if(_s)_s.click()});
`;
 return source.replace("$('#settings').onclick",code+"\n$('#settings').onclick");
}
export function identityPracticeStyles(map:string,lesson:string){const bg=settingUrl(lesson);return CARD_CSS+`
/* The card the owner approved is the letters lesson's card: a dark translucent
   panel on the live scene, a white pill, a framed picture, and plain white word
   buttons with nothing else in them. These rules sit last so they win. */
.tw-card{background:rgba(24,20,58,.86)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:28px!important;box-shadow:0 18px 50px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08)!important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.tw-badge{background:rgba(255,255,255,.95)!important;color:#1f2937!important;border:0!important;border-radius:9999px!important;padding:6px 18px!important;box-shadow:0 4px 14px rgba(0,0,0,.25)!important}
.tw-art{background:linear-gradient(145deg,rgba(255,255,255,.10),rgba(255,255,255,.03))!important;border:1px solid rgba(255,255,255,.18)!important;border-radius:22px!important}
.tw-opt,.tw-w{background:#fff!important;color:#1e1b4b!important;border:0!important;border-bottom:0!important;border-radius:18px!important;box-shadow:0 6px 16px rgba(0,0,0,.25)!important;font-weight:900!important}
.tw-arrow,.tw-opt .arrow,.tw-opt svg.arrow,.answer-arrow{display:none!important}
.game-question{background:rgba(24,20,58,.86)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:28px!important;box-shadow:0 18px 50px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08)!important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.answers .answer{background:#fff!important;color:#1e1b4b!important;border:0!important;border-radius:18px!important;box-shadow:0 6px 16px rgba(0,0,0,.25)!important;font-weight:900!important;justify-content:center!important}
.answers .answer::after,.answers .answer:after{content:none!important;display:none!important}
.answers .answer .arrow,.answers .answer .answer-arrow,.answers .answer .answer-art{display:none!important}

html,body{min-height:100%;margin:0;background:#0b1220!important}body{min-height:100vh!important}body{padding:0!important}body>header,body>footer,#practice-banner,.stage-navigation,.game-toolbar,.progress-track,.lion-guide,.intro-postcard,.lesson-intro>.back,.practice-map-nav{display:none!important}#main{padding:8px!important;padding-top:104px!important;max-width:1100px;margin:auto;min-height:100vh!important}.lesson-intro{padding:8px!important}.intro-grid{display:block!important}.intro-grid h1{font-size:25px;margin:4px 0}.intro-grid h2{font-size:20px;margin:4px 0}.intro-grid p{margin:6px 0}.game{padding:0!important}.game-world{background:transparent!important;box-shadow:none;border:0;display:flex;flex-direction:column;gap:12px;min-height:calc(100vh - 76px)!important}.game-question{padding:16px!important;border:1px solid #d7bb72!important;border-radius:24px;background:#121d32ed!important}.game-question h1{font-size:24px!important}.lion-task{display:none}.play-area{border:1px solid #d7bb7280!important;border-radius:24px!important;background:linear-gradient(#122238e8,#122238ee),url('${bg}') center/cover!important;min-height:190px!important;padding:16px!important}.feedback{background:#121d32ed!important;margin:0!important;padding:14px!important;border-radius:20px}.phrasebook{margin:12px 0!important;padding:14px!important;background:#121d32ed!important}.vocab{border:1px solid #e1bc7780!important;border-radius:18px!important;background:linear-gradient(145deg,#2a3750,#102332)!important;box-shadow:0 5px 0 #081321!important}.vocab span{color:#fff0cf!important}.choice,.word,.discovery-card{border-radius:18px!important;border-color:#d4b474!important}.lion-feedback svg,.result-lion svg{display:none}.lion-feedback:before{content:'';display:block;width:45px;height:45px;background:url('/api/english-adventure/identity-art/leo-logo.webp') center/cover;border-radius:50%}.result{padding:18px;background:#121d32ed;border:1px solid #d7bb72;border-radius:24px}@media(min-width:850px){.game-world{display:flex!important;flex-direction:column;align-items:stretch;gap:12px}.feedback{grid-column:1/-1}.play-area{max-height:none}.dressed-explorer{height:110px!important;width:110px!important}.scene-illustration{height:55px!important;width:80px!important}.dressing-stage{width:110px!important}.scene-choice{padding:6px!important;min-height:60px}.scene-choice svg{max-height:70px}.scene-choices{gap:6px}.game-question{align-self:stretch;display:flex;flex-direction:column;justify-content:center}.feedback{min-height:45px!important}.play-area{min-height:180px!important}.discovery-item svg,.discovery-item img{max-height:70px}.furniture-world,.room-dollhouse{min-height:220px!important}.packing-stage,.classroom-stage{min-height:130px!important;max-height:180px}.position-scene{transform:scale(.75);margin:-35px auto;width:100%}}.scene-choices button img,.discovery-card img{object-fit:contain}.body-game{max-width:300px;margin:auto}
/* ── The same card as the letters and numbers lessons ────────────────────────
   He said the third lesson looked like a different product: purple panels with
   thin pink borders dropped on a screenshot. These rules give every panel the
   glass card of lessons one and two - one surface, one border, one radius, one
   shadow - so a card reads as part of the lesson rather than as a picture with a
   box on it. Layout and wording are untouched. */
.game-question,.play-area,.feedback,.phrasebook,.result,.vocab{
  background:linear-gradient(160deg,rgba(20,15,55,.92),rgba(12,10,38,.94))!important;
  border:2px solid rgba(245,166,35,.55)!important;
  border-radius:24px!important;
  box-shadow:0 18px 44px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06)!important;
  backdrop-filter:blur(18px) saturate(150%)!important;
  -webkit-backdrop-filter:blur(18px) saturate(150%)!important;
}
.game-question h1{color:#fff!important;letter-spacing:.2px}
.game-question p{color:#e8dcc4!important}
.play-area{border-color:rgba(245,166,35,.35)!important}
.play-area>.story-visual,.play-area>.signal-light{opacity:.9}
.choice,.word,.discovery-card,.paint-pot,.scene-choice,.body-target{
  background:linear-gradient(160deg,rgba(38,28,84,.92),rgba(22,18,58,.94))!important;
  border:2px solid rgba(245,166,35,.45)!important;
  border-radius:20px!important;
  color:#fff!important;
  box-shadow:0 10px 24px rgba(0,0,0,.35)!important;
  transition:transform .12s ease,border-color .12s ease,box-shadow .12s ease;
}
.choice:hover,.word:hover,.discovery-card:hover,.paint-pot:hover,.body-target:hover{
  border-color:rgba(245,166,35,.9)!important;
  transform:translateY(-1px);
  box-shadow:0 14px 30px rgba(0,0,0,.45)!important;
}
.choice:focus-visible,.word:focus-visible,.discovery-card:focus-visible,.primary:focus-visible{
  outline:3px solid #f5a623!important;outline-offset:3px
}
.primary,#next,#submit-order,#submit-load{
  background:linear-gradient(135deg,#f5a623,#e07b16)!important;
  color:#1b1206!important;border:0!important;border-radius:20px!important;
  box-shadow:0 12px 26px rgba(245,166,35,.35)!important;font-weight:900!important;
}
.feedback{color:#f4ead6!important}
/* A choice card is a picture of the thing it names, then the word. */
.answer{display:flex!important;align-items:center!important;gap:12px!important;padding:10px 14px!important;text-align:right}
.answer-art{width:52px;height:52px;flex:0 0 auto;border-radius:14px;object-fit:contain;background:rgba(255,255,255,.06)}
.answer-number{flex:0 0 auto}
@media(min-width:850px){.answer-art{width:64px;height:64px}}
@media(max-width:600px){.game-question h1{font-size:20px!important}.game-question{padding:14px!important}.play-area{padding:12px!important}.choice{min-height:48px}.game-world{gap:8px}.vocab-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}`}
