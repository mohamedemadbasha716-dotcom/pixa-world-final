'use client';
import {settingUrl} from './settings';
import {useCallback, useEffect, useRef, useState} from 'react';
import {TopHUD,BottomHUD} from './Lesson';
import ReturnMenu from './ReturnMenu';
import LeoGuide, {type LeoMood} from './LeoGuide';
import {englishPracticeGuide, lineFor, type GuideEntry} from '@/lib/guide/script';
import {teachingPlan, missingTakes, gameLine, sayLine} from '@/lib/guide/teaching';
import {speakGuideLine, stopGuide, unlockGuideAudio, isGuideAudioUnlocked, preloadGuideTakes, type GuidePlayResult} from '@/lib/guide/speaker';

/**
 * The kinds of activity the practice lessons are built from, as the player names
 * them, and the guide line each one speaks. The player calls the write stage
 * "word-write", the recording stage "word-speech" and the word choice
 * "word-use"; the guide has one line per kind of screen, so they meet here.
 */
const GUIDE_KIND: Record<string, string> = {
 'word-write': 'write',
  'word-teach': 'listen',
 'word-speech': 'say',
 'word-use': 'pick',
 'word-order': 'order',
 order: 'order',
 paint: 'paint',
 body: 'body',
 choice: 'choice',
 load: 'load',
};

function guideKind(task: string, prompt: string): string {
 if (task === 'choice' && /listen/i.test(prompt)) return 'listen';
 return GUIDE_KIND[task] || task;
}

/**
 * The practice lessons on the first map run inside the embedded player as a
 * list of activities. Leo sits in this page, not in the player, so his line can
 * be spoken before the activity makes its own sound: the player asks for the
 * word, this page says what to do, then lets the word through.
 */
export default function PracticeLesson({map,lesson,onExit,onCharacter,member=false,frameBase='/api/english-adventure/play'}:{member?:boolean;map:number;lesson:{id:string;name:string};onExit:()=>void;onCharacter:()=>void;frameBase?:string}){
 const frame=useRef<HTMLIFrameElement>(null);
 const [stage,setStage]=useState({index:0,total:5,furthest:0,kind:''});
 const [mobile,setMobile]=useState(false);
 // Mobile browsers drop any sound played before the first tap, so the lesson does
 // not mount until the child starts it. The tap unlocks the guide, and the
 // arrival line is the first thing that plays after it.
 const [started,setStarted]=useState(false);
 const [stats,setStats]=useState({points:0,streak:0,gems:0,level:1,energy:5,hints:3,levelProgress:0});
 const [guideText,setGuideText]=useState<string|null>(null);
 const [guideSpeaking,setGuideSpeaking]=useState(false);
 const [leoMood,setLeoMood]=useState<LeoMood>('idle');
 const lastGuideRef=useRef<GuideEntry|null>(null);
 const queueGenRef=useRef(0);
 const queueRef=useRef<Promise<void>>(Promise.resolve());
 const stageKeyRef=useRef('');
 const pendingGoRef=useRef(false);
 // Set the first time the player announces a stage itself.
 const toldRef=useRef(false);
 // The stage the page has already spoken for. A stage message that arrives after
 // the page has announced that same stage must not cut the line it just started.
 const announcedRef=useRef('');
 // The opening belongs to the lesson, not to the item: the player restarts its
 // stage list at index 0 for every word, so gating the opening on index===0
 // made it play again on father, mother and every item after them.
 const openingPlayedRef=useRef(false);
 const saidStageRef=useRef('');
 const taughtRef=useRef<Set<string>>(new Set());

 const runGuideLine=useCallback(async(entry:GuideEntry|null):Promise<GuidePlayResult>=>{
  if(!entry)return 'failed';
  lastGuideRef.current=entry;
  setGuideText(entry.text);
  setGuideSpeaking(true);
  const result=await speakGuideLine(entry,englishPracticeGuide.voiceLocale);
  // سطر مالوش تسجيل ما بيتقالش، فاللافتة ما تفضلش مكتوبة على الفاضي
  if(result==='failed')setGuideText(null);
  setGuideSpeaking(false);
  return result;
 },[]);

 const enqueue=useCallback((job:(gen:number)=>Promise<void>)=>{
  const gen=queueGenRef.current;
  queueRef.current=queueRef.current.then(()=> (gen===queueGenRef.current?job(gen):undefined)).catch(()=>{});
 },[]);

 const cutGuide=useCallback(()=>{
  queueGenRef.current+=1;
  queueRef.current=Promise.resolve();
  stopGuide();
  setGuideSpeaking(false);
 },[]);

 // The player is holding its first sound: say what the activity wants, then
 // release it. A stage with no line of its own releases it straight away.
 const sayStage=useCallback((index:number,kind:string,words:string[]=[])=>{
  // The player now announces a stage twice - once when it renders it and once
  // from its own speak() - so the line is said once per stage and the player is
  // still released to make its own sound.
  const key=index+':'+kind;
  announcedRef.current=key;
  stageKeyRef.current=key;
  // A short trace so a QA harness can see which line the page decided to say,
  // and why a stage said nothing.
  try{const w=window as unknown as {__pixaTeach?: unknown[]};w.__pixaTeach=w.__pixaTeach||[];if(w.__pixaTeach.length<60)w.__pixaTeach.push({stage:key,again:saidStageRef.current===key})}catch{/* trace only */}
  if(saidStageRef.current===key){
   if(pendingGoRef.current){pendingGoRef.current=false;try{frame.current?.contentWindow?.postMessage({type:'pixa-audio-go'},location.origin)}catch{/* frame gone */}}
   return;
  }
  saidStageRef.current=key;
  const opening=!openingPlayedRef.current&&index===0?lineFor(englishPracticeGuide,'open:'+lesson.id,{}):null;
  if(opening)openingPlayedRef.current=true;
  // Teaching first: the framing line and the words this card uses, each one
  // said with its meaning, before the card asks for anything.
  // A word card teaches the word it is about, not the distractors around it: the
  // options on a pick card are other items, and teaching them here would put a
  // word in the child's hands before its own block ever reaches it.
  // A sentence card is taught by its own meaning line, not word by word: the
  // words of a sentence are not new vocabulary and saying them alone teaches
  // nothing. It also must not keep the previous card's caption on screen while
  // it waits, so the caption is cleared the moment the stage changes.
  const teachingWords=kind==='write'||kind==='say'||kind==='pick'?words.slice(0,1):words;
  const teaching=kind==='order'?[]:teachingPlan(kind,teachingWords).filter(take=>!taughtRef.current.has(take.slug));
  if(!opening&&teaching.length===0)setGuideText(null);
  for(const take of teaching)taughtRef.current.add(take.slug);
  try{const w=window as unknown as {__pixaTeach?: unknown[]};w.__pixaTeach=w.__pixaTeach||[];if(w.__pixaTeach.length<60)w.__pixaTeach.push({plan:teaching.map(take=>take.slug),words:words.slice(0,3)})}catch{/* trace only */}
  // A pick card asks for the word that matches the picture. Leo's pick line asks a
  // different question - which word was just heard - and the card plays nothing, so
  // the caption contradicted the card and could not be answered from the screen.
  const stageLine=kind&&kind!=='pick'?lineFor(englishPracticeGuide,kind,{}):null;
  // Said directly, not through the queue: the queue's generation check ran the
  // stage line against a counter that the player's own stage message kept
  // bumping, so the line was dropped a moment before it could play.
  void (async()=>{
   // The lesson's own opening comes first, once, before any word: it is what
   // tells the child where they are. Then the words this card uses, then the
   // line for this kind of card.
   if(opening){
    const result=await runGuideLine(opening);
    if(announcedRef.current!==key)return;
    if(result==='blocked')unlockGuideAudio();
   }
   for(const take of teaching){
    if(announcedRef.current!==key)return;
    const result=await speakGuideLine({id:take.slug,text:take.line,audio:take.audio,recordedOnly:true},englishPracticeGuide.voiceLocale);
    if(announcedRef.current!==key)return;
    if(result==='blocked')unlockGuideAudio();
   }
   for(const entry of [stageLine]){
    if(!entry)continue;
    if(announcedRef.current!==key)return;
    const result=await runGuideLine(entry);
    if(announcedRef.current!==key)return;
    if(result==='blocked')unlockGuideAudio();
   }
   if(pendingGoRef.current){
    pendingGoRef.current=false;
    try{frame.current?.contentWindow?.postMessage({type:'pixa-audio-go'},location.origin)}catch{/* frame gone */}
   }
  })();
 },[runGuideLine]);

 const repeatGuide=useCallback(()=>{
  unlockGuideAudio();
  const entry=lastGuideRef.current;
  if(!entry)return;
  cutGuide();
  enqueue(async()=>{await runGuideLine(entry)});
 },[cutGuide,enqueue,runGuideLine]);

 useEffect(()=>{
  const resize=()=>setMobile(innerWidth<1024);
  resize();addEventListener('resize',resize);
  const receive=(e:MessageEvent)=>{
   if(e.origin!==location.origin||e.source!==frame.current?.contentWindow)return;
   const data=e.data||{};
   if(data.type==='pixa-stage'){
    toldRef.current=true;
    setStage({index:Number(data.index)||0,total:Number(data.total)||5,furthest:Number(data.furthest)||0,kind:String(data.kind||'')});
    const toldKind=guideKind(String(data.kind||''),String(data.prompt||''));
    const key=`${Number(data.index)||0}:${toldKind}`;
    // Only a real move to another stage cuts Leo off. The player's own message
    // arrives after the page has spoken for that stage, and cutting there threw
    // away the teaching line a moment after it started.
    if(stageKeyRef.current!==key){stageKeyRef.current=key;if(announcedRef.current!==key)cutGuide();setGuideText(null);setLeoMood('idle')}
   }
   // The child has spoken: Leo answers him out loud, one line only. Praise and
   // correction never play together, and after praise he moves him on.
   if(data.type==='pixa-say'){
    const right=String(data.result)==='right';
    const toEntry=(t:ReturnType<typeof sayLine>)=>t?{id:t.slug,text:t.line,audio:t.audio,recordedOnly:true}:null;
    const first=toEntry(sayLine(right?'right':'wrong'));
    const next=right?toEntry(sayLine('next')):null;
    if(first){
     void (async()=>{
      const result=await runGuideLine(first);
      if(result==='blocked')unlockGuideAudio();
      if(next){await runGuideLine(next)}
      try{frame.current?.contentWindow?.postMessage({type:'pixa-say-go'},location.origin)}catch{/* frame gone */}
     })();
    }else{
     try{frame.current?.contentWindow?.postMessage({type:'pixa-say-go'},location.origin)}catch{/* frame gone */}
    }
   }
   if(data.type==='pixa-wants-audio'){
    pendingGoRef.current=true;
    toldRef.current=true;
    sayStage(Number(data.index ?? stage.index ?? 0),guideKind(String(data.kind ?? ''),String(data.prompt ?? '')),Array.isArray(data.words)?data.words.map(String):[]);
   }
   // Inside a game Leo is the teacher, not a voice before the card: he says the
   // answer was right, or corrects it kindly, and the player's own feedback line
   // is released after him rather than talking over him.
   if(data.type==='pixa-feedback'){
    const line=gameLine(guideKind(String(data.kind||''),''),String(data.result)==='right'?'right':'wrong');
    if(line){
     void (async()=>{
      const result=await runGuideLine({id:line.slug,text:line.line,audio:line.audio,recordedOnly:true});
      if(result==='blocked')unlockGuideAudio();
      try{frame.current?.contentWindow?.postMessage({type:'pixa-audio-go'},location.origin)}catch{/* frame gone */}
     })();
    }else{
     try{frame.current?.contentWindow?.postMessage({type:'pixa-audio-go'},location.origin)}catch{/* frame gone */}
    }
   }
   if(data.type==='pixa-exit'&&member)onExit();
   if(data.type==='pixa-reward'&&data.points===10)setStats(s=>({...s,points:s.points+10,streak:s.streak+1}));
  };
  addEventListener('message',receive);
  return()=>{removeEventListener('resize',resize);removeEventListener('message',receive)};
 },[member,onExit,sayStage,cutGuide,stage.index,stage.kind]);

 // The player's own stage announcement cannot be relied on: it re-wraps its
 // render function while it boots and the last wrap is not ours. So the page
 // watches the stage it is actually showing - the task counter and the kind of
 // play area - and announces from there. Nothing in the player has to cooperate.
 useEffect(()=>{
  let last='';
  const read=()=>{
   const doc=frame.current?.contentDocument;
   if(!doc)return;
   // The player announces its own stage now. This stays only for a build that
   // stops announcing, so it never speaks over a line already being said.
   if(toldRef.current)return;
   // The practice layout does not use the player's own class names, so the stage
   // is found by its shape: the "n / m" counter, and the English on the card.
   const counterEl=Array.from(doc.querySelectorAll('div,span,p,output')).find(el=>el.children.length===0&&/^[^\d]{0,12}\d+\s*\/\s*\d+\s*$/.test((el.textContent||'').trim()));
   const counter=(counterEl?.textContent||'').trim();
   const hasPaint=!!doc.querySelector('.paint-pot, .paint-palette');
   const hasBody=!!doc.querySelector('.body-target, .body-game');
   const hasOrder=!!doc.querySelector('.word-bank, .sentence-track');
   const hasAnswers=!!doc.querySelector('.answers, .answer, .choice');
   const kind=hasPaint?'paint':hasBody?'body':hasOrder?'order':hasAnswers?'choice':'write';
   const title=(doc.querySelector('h1')?.textContent||'').trim().slice(0,40);
   const key=counter+'|'+kind+'|'+title;
   if(!counter){
     try{const w=window as unknown as {__pixaStageWatch?: unknown[]};w.__pixaStageWatch=w.__pixaStageWatch||[];if(w.__pixaStageWatch.length<40)w.__pixaStageWatch.push({counter:null,kind:null,docOk:true})}catch{/* trace only */}
     return;
   }
   if(key===last)return;
   last=key;
   const words:string[]=[];
   doc.querySelectorAll('[lang="en"], .answer, .word, .paint-pot b, .body-target').forEach(el=>{
     const t=(el.textContent||'').replace(/^\s*\d+\s*/,'').replace(/→/g,'').replace(/\s+/g,' ').trim();
     if(t&&/^[A-Za-z][A-Za-z ,.!?'-]{1,30}$/.test(t))words.push(t);
   });
   const index=Number((counter.split('/')[0]||'1').trim())-1||0;
   // A short trace so a QA harness can see exactly what the watcher read.
   try{const w=window as unknown as {__pixaStageWatch?: unknown[]};w.__pixaStageWatch=w.__pixaStageWatch||[];if(w.__pixaStageWatch.length<40)w.__pixaStageWatch.push({counter,kind,words:words.slice(0,4),title})}catch{/* trace only */}
   sayStage(index,kind,words);
  };
  const startedAt=Date.now();
  const timer=window.setInterval(()=>{if(Date.now()-startedAt>3000)read()},600);
  return()=>window.clearInterval(timer);
 },[sayStage]);
 useEffect(()=>()=>stopGuide(),[]);

 useEffect(()=>{
  preloadGuideTakes([
   '/guide/en/'+lesson.id+'/lesson-open.mp3',
   '/guide/en/stages/choice.mp3',
   '/guide/en/stages/listen.mp3',
   '/guide/en/stages/order.mp3',
   '/guide/en/stages/paint.mp3',
   '/guide/en/stages/body.mp3',
  ]);
 },[lesson.id]);

 const send=(delta:number)=>frame.current?.contentWindow?.postMessage({type:'pixa-stage-go',delta},location.origin);

 return <main className="h-[100dvh] overflow-hidden text-white bg-slate-950" dir="rtl">
  <img src={settingUrl(lesson.id)} alt="" className="fixed inset-0 w-full h-full object-cover"/>
  <div className="fixed inset-0 bg-slate-950/35"/>
  <TopHUD stats={stats} level={1} currentStep={Math.min(4,Math.floor(stage.index/stage.total*5))} totalSteps={5} onHome={()=>location.assign('/')} isMobile={mobile}/>
  <ReturnMenu inLesson onMap={onExit} onCharacter={onCharacter}/>
  <LeoLionSafe mood={leoMood} onTap={repeatGuide} speaking={guideSpeaking}/>
  {guideText && (
   <div style={{position:'fixed',left:0,right:0,bottom:116,zIndex:60,display:'flex',justifyContent:'center',padding:'0 12px',pointerEvents:'none'}}>
    <div dir="rtl" role="status" aria-live="polite" style={{
     display:'inline-block',maxWidth:300,
     background:'rgba(8,20,28,.92)',border:'1px solid rgba(245,166,35,.45)',
     borderRadius:14,padding:'7px 12px',color:'#fff',fontSize:12,
     fontWeight:700,lineHeight:1.6,textAlign:'center',
     boxShadow:'0 10px 24px rgba(0,0,0,.45)',
    }}>{guideText}</div>
   </div>
  )}
  <p className="fixed top-[60px] left-2 z-40 rounded-xl bg-slate-950/90 text-amber-200 text-[10px] p-1">{lesson.name}</p>
  <nav hidden={member} className="fixed top-[102px] md:top-[78px] inset-x-3 z-40 flex items-center justify-center gap-2"><button aria-label="المرحلة السابقة" disabled={!stage.index} onClick={()=>send(-1)} className="w-8 h-8 grid place-items-center text-white font-black text-lg bg-slate-950 rounded-full border-2 border-amber-200 disabled:opacity-60">→</button><span dir="ltr" className="bg-slate-950/95 text-xs rounded-xl p-1">{Math.min(stage.index+1,stage.total)} / {stage.total}</span><button aria-label="المرحلة التالية" disabled={stage.index>=stage.furthest} onClick={()=>send(1)} className="w-8 h-8 grid place-items-center text-white font-black text-lg bg-slate-950 rounded-full border-2 border-amber-200 disabled:opacity-60">←</button></nav>
  {!started && (
   <div style={{position:'fixed',inset:0,zIndex:70,display:'grid',placeItems:'center',background:'rgba(2,6,23,.55)'}}>
    <button onClick={()=>{unlockGuideAudio();setStarted(true)}} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:10,background:'linear-gradient(#fde68a,#f59e0b)',color:'#020617',border:'3px solid #fffbeb',borderRadius:24,padding:'18px 34px',fontWeight:900,fontSize:20,boxShadow:'0 18px 40px rgba(0,0,0,.5)'}}>
     <span style={{fontSize:34}}>▶</span>
     يلا نبدأ
    </button>
   </div>
  )}
  <div className="absolute inset-0">{started && <iframe ref={frame} title={lesson.name} src={frameBase+'?'+(member?'':'practice=1&')+'map='+map+'&identity=1&lesson='+encodeURIComponent(lesson.id)+(()=>{try{const q=new URLSearchParams(location.search).get('qaSay');return q?'&qaSay='+encodeURIComponent(q):''}catch{return ''}})()} className="w-full h-full border-0 bg-transparent"/>}</div>
  <BottomHUD savedNote={member} stats={stats} treasureState="closed" onMap={onExit} onHint={()=>alert(member?'تعليمات النشاط والتلميح متاحين داخل الكارت.':'تعليمات النشاط والتلميح متاحين داخل الكارت. هذه مراجعة بلا حفظ.')} isMobile={mobile}/>
 </main>;
}

function LeoLionSafe({mood,onTap,speaking}:{mood:LeoMood;onTap:()=>void;speaking:boolean}){
 return <LeoGuide mood={mood} message={null} onTap={onTap} speaking={speaking}/>;
}
