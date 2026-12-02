'use client';
import {Suspense,useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {useSearchParams} from 'next/navigation';
import map1 from '@/lib/adultsWorld/map1.json';
import FrenchGhostInput from '@/app/language-adventure/FrenchGhostInput';
import SpeechPractice from '@/app/language-adventure/SpeechPractice';
import {speakGerman,stopAdultsAudio,playAdultsChime} from '../adultsAudio';
import {adultsBootstrap} from '../adultsSession';
import {playBuzzSound,playComboSound} from '@/lib/audio/sounds';

type Item={de:string;ar:string;en:string;type?:boolean;speak?:boolean};
type Situation={promptAr:string;promptEn:string;answer:string;options:string[];audio?:string};
const norm=(s:string)=>s.normalize('NFC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLocaleLowerCase('de-DE');

function LessonInner(){
 const params=useSearchParams();
 const dayId=Number(params.get('day')||'1');
 const day=map1.days.find(d=>d.id===dayId)||map1.days[0];
 const items=day.items as Item[];
 const sentences=day.sentences as Item[];
 const dialogue=day.dialogue as Item[];
 const situations=day.situations as Situation[];

 // stages: words -> sentences -> dialogue -> situations -> quiz -> done
 const [stage,setStage]=useState<'words'|'sentences'|'dialogue'|'situations'|'quiz'|'done'>('words');
 const [idx,setIdx]=useState(0);
 const [phase,setPhase]=useState<'write'|'speak'>('write');
 const [answer,setAnswer]=useState('');
 const [status,setStatus]=useState<'idle'|'correct'|'wrong'>('idle');
 const [speechReady,setSpeechReady]=useState(false);
 const [picked,setPicked]=useState<string|null>(null);
 const [quizScore,setQuizScore]=useState(0);
 const gen=useRef(0);
 useEffect(()=>{void adultsBootstrap()},[]);

 const current:Item|undefined=stage==='words'?items[idx]:stage==='sentences'?sentences[idx]:undefined;

 // auto-speak the narrator word/line whenever a new one appears
 useEffect(()=>{if(!current)return;const t=setTimeout(()=>speakGerman(current.de),450);return()=>clearTimeout(t)},[stage,idx]);

 // quiz questions: 3 from today + 2 review from earlier days (de -> meaning)
 const quizRef=useRef<{q:Item;options:string[]}|null>(null);
 const buildQuiz=(n:number)=>{
  const earlier=map1.days.filter(d=>d.id<dayId).flatMap(d=>d.items as Item[]);
  const pick=(pool:Item[],k:number)=>[...pool].sort(()=>Math.random()-0.5).slice(0,k);
  const today=pick(items,Math.min(3,items.length));
  const review=pick(earlier.length?earlier:items,Math.min(2,(earlier.length?earlier:items).length));
  return [...today,...review].slice(0,5).map(q=>({q,options:[...new Set([q.ar,...pick(items.filter(x=>x.de!==q.de),3).map(x=>x.ar)])].sort(()=>Math.random()-0.5)}));
 };
 const [quiz,setQuiz]=useState<ReturnType<typeof buildQuiz>|null>(null);
 useEffect(()=>{if(stage==='quiz'&&!quiz)setQuiz(buildQuiz(5))},[stage]);

 const advance=()=>{
  setAnswer('');setStatus('idle');setSpeechReady(false);setPicked(null);
  if(stage==='words'){
   if(phase==='write'&&current?.speak){setPhase('speak');return}
   setPhase('write');
   if(idx+1<items.length){setIdx(idx+1);return}
   setIdx(0);setStage(sentences.length?'sentences':'dialogue');return;
  }
  if(stage==='sentences'){
   if(idx+1<sentences.length){setIdx(idx+1);return}
   setIdx(0);setStage(dialogue.length?'dialogue':'situations');return;
  }
  if(stage==='dialogue'){
   if(idx+1<dialogue.length){setIdx(idx+1);return}
   setIdx(0);setStage(situations.length?'situations':'quiz');return;
  }
  if(stage==='situations'){
   if(idx+1<situations.length){setIdx(idx+1);return}
   setIdx(0);setStage('quiz');return;
  }
  if(stage==='quiz'){
   if(idx+1<(quiz?.length||0)){setIdx(idx+1);return}
   setStage('done');
  }
 };

 const checkTyped=async(v:string)=>{
  if(!current||status==='correct')return;
  if(norm(v)!==norm(current.de)){if(norm(v).length>=norm(current.de).length){setStatus('wrong');playBuzzSound();setTimeout(()=>{setAnswer('');setStatus('idle')},700)}return}
  setStatus('correct');playAdultsChime();setTimeout(advance,650);
 };

 const speechDone=()=>{playAdultsChime();advance()};
 const quit=()=>{stopAdultsAudio();location.assign('/adults-world')};

 const pickOption=(opt:string,expected:string,last:boolean)=>{
  if(picked)return;
  const ok=opt===expected;setPicked(opt);
  if(ok){playAdultsChime();if(stage==='quiz')setQuizScore(s=>s+1)}else playBuzzSound();
  setTimeout(advance,ok?650:1000);
 };

 const pass=quizScore>=4;
 useEffect(()=>{if(stage!=='done')return;playComboSound();
  if(pass){try{const v=JSON.parse(localStorage.getItem('pixa-adults-progress')||'[]');if(!v.includes(dayId)){v.push(dayId);localStorage.setItem('pixa-adults-progress',JSON.stringify(v))}}catch{}}
 },[stage]);

 const stepTotal=items.length+sentences.length+dialogue.length+situations.length+5;
 const stepNow=(stage==='words'?idx:stage==='sentences'?items.length+idx:stage==='dialogue'?items.length+sentences.length+idx:stage==='situations'?items.length+sentences.length+dialogue.length+idx:stage==='quiz'?items.length+sentences.length+dialogue.length+situations.length+idx:stepTotal);

 return <main dir="rtl" className="min-h-screen flex flex-col items-center" style={{background:'linear-gradient(#0b1d26,#12333f)',color:'#fff'}}>
  <header className="w-full flex items-center justify-between px-4 py-3" style={{background:'#12333f'}}>
   <button onClick={quit} className="text-sm font-bold opacity-80 hover:opacity-100">→ الخريطة</button>
   <h1 className="text-lg font-black">اليوم {day.id}: {day.titleAr}</h1>
   <span className="text-xs opacity-70">{Math.min(stepNow+1,stepTotal)}/{stepTotal}</span>
  </header>
  <p id="adults-audio-status" className="text-xs opacity-70 mt-2" role="status"/>
  <div className="w-full max-w-lg flex-1 flex flex-col items-center justify-center gap-4 p-4">
   {stage==='done'?<div className="text-center flex flex-col items-center gap-4">
     <div className="text-6xl">{pass?'🏆':'💪'}</div>
     <h2 className="text-2xl font-black">{pass?'مبروك! عديت اليوم '+day.id:'قريب! نتيجتك '+quizScore+'/5'}</h2>
     <p className="opacity-80">{pass?'اليوم الجاي اتفتح على الخريطة.':'محتاج 4/5 عشان تعدي. راجع وحاول تاني.'}</p>
     <div className="flex gap-3">
      <Link href="/adults-world" className="rounded-full px-6 py-3 font-black" style={{background:'#f5a623',color:'#12333f'}}>الخريطة</Link>
      {!pass&&<button onClick={()=>{setStage('words');setIdx(0);setPhase('write');setQuizScore(0);setQuiz(null)}} className="rounded-full px-6 py-3 font-black border-2 border-white">إعادة اليوم</button>}
     </div>
    </div>
   :stage==='quiz'&&quiz?<div className="w-full flex flex-col items-center gap-4">
     <p className="text-sm opacity-80">الاختبار · سؤال {idx+1}/5 {idx>=3?'(مراجعة)':''}</p>
     <h2 lang="de" dir="ltr" className="text-3xl font-black">{quiz[idx].q.de}</h2>
     <p className="text-sm opacity-80">اختار المعنى الصح</p>
     <div className="grid gap-2 w-full">
      {quiz[idx].options.map(o=><button key={o} onClick={()=>pickOption(o,quiz[idx].q.ar,false)} disabled={!!picked}
        className="rounded-2xl px-4 py-3 font-bold text-lg border-2"
        style={{background:picked===o?(o===quiz[idx].q.ar?'#2f9e63':'#b0433a'):'rgba(255,255,255,0.08)',borderColor:'rgba(255,255,255,0.25)'}}>{o}</button>)}
     </div>
    </div>
   :stage==='situations'?<div className="w-full flex flex-col items-center gap-4">
     <p className="text-sm opacity-80">موقف {idx+1}/{situations.length}</p>
     <h2 className="text-2xl font-black text-center">{situations[idx].promptAr}</h2>
     <p className="text-sm opacity-70">{situations[idx].promptEn}</p>
     <div className="grid gap-2 w-full">
      {situations[idx].options.map(o=><button key={o} lang="de" dir="ltr" onClick={()=>pickOption(o,situations[idx].answer,false)} disabled={!!picked}
        className="rounded-2xl px-4 py-3 font-bold text-lg border-2"
        style={{background:picked===o?(o===situations[idx].answer?'#2f9e63':'#b0433a'):'rgba(255,255,255,0.08)',borderColor:'rgba(255,255,255,0.25)'}}>{o}</button>)}
     </div>
    </div>
   :stage==='dialogue'?<div className="w-full flex flex-col items-center gap-4">
     <p className="text-sm opacity-80">المحادثة · جملة {idx+1}/{dialogue.length}</p>
     <h2 lang="de" dir="ltr" className="text-2xl font-black text-center">{dialogue[idx].de}</h2>
     <p className="opacity-80">{dialogue[idx].ar}</p>
     <div className="flex gap-3">
      <button onClick={()=>speakGerman(dialogue[idx].de)} aria-label="استمع" className="rounded-full px-5 py-2 font-black border-2 border-white">🔊 اسمع</button>
      <button onClick={advance} className="rounded-full px-5 py-2 font-black" style={{background:'#f5a623',color:'#12333f'}}>اللي بعده</button>
     </div>
    </div>
   :current?<div className="w-full flex flex-col items-center gap-4">
     <p className="text-sm opacity-80">{stage==='words'?'كلمة':'جملة'} {idx+1}/{stage==='words'?items.length:sentences.length} · {phase==='write'?'اسمع واكتب':'قول بصوتك'}</p>
     {phase!=='write'&&<h2 lang="de" dir="ltr" className="text-3xl font-black">{current.de}</h2>}
     <p className="opacity-80">{current.ar}</p>
     <button onClick={()=>speakGerman(current.de)} aria-label="استمع" className="rounded-full px-5 py-2 font-black border-2 border-white">🔊 اسمع</button>
     {stage==='sentences'||phase==='speak'?
      <div className="w-full flex flex-col items-center gap-3">
       <SpeechPractice target={current.de} locale="de-DE" onReady={setSpeechReady} onOutcome={()=>{}}/>
       <button disabled={!speechReady} onClick={speechDone} className="rounded-full px-6 py-3 font-black" style={{background:'#f5a623',color:'#12333f',opacity:speechReady?1:0.5}}>كمّل</button>
      </div>
     :<div className="w-full" dir="ltr">
       <FrenchGhostInput word={current.de} value={answer} onChange={v=>{setAnswer(v);if(norm(v)===norm(current.de))void checkTyped(v);else if(status!=='idle')setStatus('idle')}} onEnter={()=>void checkTyped(answer)} status={status}/>
      </div>}
     <p role="status" className="font-bold" style={{color:status==='correct'?'#7ee2a8':status==='wrong'?'#ff9d8f':'transparent'}}>{status==='correct'?'صحيح!':status==='wrong'?'جرّب تاني.':'.'}</p>
    </div>:null}
  </div>
 </main>;
}

export default function AdultsLesson(){return <Suspense fallback={<main className="min-h-screen" style={{background:'#0b1d26'}}/>}><LessonInner/></Suspense>}
