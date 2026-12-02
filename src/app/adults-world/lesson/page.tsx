'use client';
import {Suspense,useEffect,useRef,useState,type ReactNode} from 'react';
import Link from 'next/link';
import {useSearchParams} from 'next/navigation';
import map1 from '@/lib/adultsWorld/map1.json';
import FrenchGhostInput from '@/app/language-adventure/FrenchGhostInput';
import AdultsSpeech from '../AdultsSpeech';
import {speakGerman,stopAdultsAudio,playAdultsChime} from '../adultsAudio';
import {adultsBootstrap} from '../adultsSession';
import {playBuzzSound,playComboSound} from '@/lib/audio/sounds';

type Item={de:string;ar:string;en:string;type?:boolean;speak?:boolean;icon?:string};
type Situation={promptAr:string;promptEn:string;answer:string;options:string[];audio?:string};
const norm=(s:string)=>s.normalize('NFC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLocaleLowerCase('de-DE');

// Pixa card craft (kids quality, mature tone): deep glass card, gold edge.
const card:React.CSSProperties={width:'100%',maxWidth:520,borderRadius:28,padding:22,background:'rgba(8,20,28,.88)',backdropFilter:'blur(6px)',border:'2px solid rgba(245,166,35,.5)',boxShadow:'0 18px 50px rgba(0,0,0,.5)',boxSizing:'border-box'};
const goldBtn:React.CSSProperties={borderRadius:999,padding:'12px 26px',fontWeight:900,background:'#f5a623',color:'#12333f',border:'none',minHeight:48,cursor:'pointer'};
const ghostBtn:React.CSSProperties={borderRadius:999,padding:'10px 22px',fontWeight:900,background:'transparent',color:'#fff',border:'2px solid rgba(255,255,255,.4)',minHeight:44,cursor:'pointer'};
function IconTile({children,size=104}:{children:ReactNode;size?:number}){return <div aria-hidden style={{width:size,height:size,borderRadius:size*0.3,display:'flex',alignItems:'center',justifyContent:'center',fontSize:size*0.54,background:'linear-gradient(145deg,#1d4ed8,#0f2a4a)',border:'2px solid rgba(245,166,35,.55)',boxShadow:'0 10px 30px rgba(0,0,0,.45)'}}>{children}</div>}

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
 const [picked,setPicked]=useState<string|null>(null);
 const [quizScore,setQuizScore]=useState(0);
 const gen=useRef(0);
 useEffect(()=>{void adultsBootstrap()},[]);

 const current:Item|undefined=stage==='words'?items[idx]:stage==='sentences'?sentences[idx]:undefined;

 // auto-speak the narrator word/line whenever a new one appears
 useEffect(()=>{if(!current)return;const t=setTimeout(()=>speakGerman(current.de),450);return()=>clearTimeout(t)},[stage,idx]);

 // quiz questions: 3 from today + 2 review from earlier days (de -> meaning)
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
  setAnswer('');setStatus('idle');setPicked(null);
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

 const speechPass=()=>{playAdultsChime();advance()};
 const quit=()=>{stopAdultsAudio();location.assign('/adults-world')};

 const pickOption=(opt:string,expected:string)=>{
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
 const optionStyle=(o:string,expected:string):React.CSSProperties=>({borderRadius:18,padding:'14px 18px',fontWeight:800,fontSize:17,textAlign:'center',cursor:'pointer',border:'2px solid '+(picked===o?(o===expected?'#2f9e63':'#b0433a'):'rgba(255,255,255,.25)'),background:picked===o?(o===expected?'#2f9e63':'#b0433a'):'rgba(255,255,255,.08)',color:'#fff'});
 const counter=<p style={{margin:0,fontSize:13,opacity:.8,fontWeight:700}}>{stage==='words'?'كلمات':stage==='sentences'?'جمل':stage==='dialogue'?'المحادثة':stage==='situations'?'مواقف':'الاختبار'}{current?` · ${stage==='words'?'كلمة':'جملة'} ${idx+1}/${stage==='words'?items.length:sentences.length}`:stage==='dialogue'?` · جملة ${idx+1}/${dialogue.length}`:stage==='situations'?` · موقف ${idx+1}/${situations.length}`:stage==='quiz'?` · سؤال ${idx+1}/5 ${idx>=3?'(مراجعة)':''}`:''}</p>;

 return <main dir="rtl" className="min-h-screen flex flex-col items-center" style={{background:'linear-gradient(rgba(6,16,22,.78),rgba(6,16,22,.92)),url(/adults-world/street.webp) center/cover fixed',color:'#fff'}}>
  <header className="w-full flex items-center justify-between px-4 py-3" style={{background:'rgba(9,25,34,.85)',borderBottom:'1px solid rgba(245,166,35,.35)'}}>
   <button onClick={quit} className="text-sm font-bold opacity-80 hover:opacity-100">→ الخريطة</button>
   <h1 className="text-lg font-black">اليوم {day.id}: {day.titleAr}</h1>
   <span className="text-xs opacity-70">{Math.min(stepNow+1,stepTotal)}/{stepTotal}</span>
  </header>
  <p id="adults-audio-status" className="text-xs opacity-70 mt-2" role="status"/>
  <div className="w-full max-w-lg flex-1 flex flex-col items-center justify-center gap-4 p-4">
   {stage==='done'?<div style={{...card,textAlign:'center',display:'flex',flexDirection:'column',alignItems:'center',gap:14}}>
     <div style={{fontSize:72,lineHeight:1}}>{pass?'🏆':'💪'}</div>
     <h2 className="text-2xl font-black" style={{margin:0}}>{pass?'مبروك! عديت اليوم '+day.id:'قريب! نتيجتك '+quizScore+'/5'}</h2>
     <p className="opacity-80" style={{margin:0}}>{pass?'اليوم الجاي اتفتح على الخريطة.':'محتاج 4/5 عشان تعدي. راجع وحاول تاني.'}</p>
     <div className="flex gap-3">
      <Link href="/adults-world" style={{...goldBtn,textDecoration:'none',display:'inline-block'}}>الخريطة</Link>
      {!pass&&<button onClick={()=>{setStage('words');setIdx(0);setPhase('write');setQuizScore(0);setQuiz(null)}} style={ghostBtn}>إعادة اليوم</button>}
     </div>
    </div>
   :stage==='quiz'&&quiz?<div style={{...card,display:'flex',flexDirection:'column',alignItems:'center',gap:12}}>
     {counter}
     <IconTile size={88}>⭐</IconTile>
     <h2 lang="de" dir="ltr" className="text-3xl font-black" style={{margin:0}}>{quiz[idx].q.de}</h2>
     <p style={{margin:0,fontSize:14,opacity:.8}}>اختار المعنى الصح</p>
     <div className="grid gap-2 w-full">
      {quiz[idx].options.map(o=><button key={o} onClick={()=>pickOption(o,quiz[idx].q.ar)} disabled={!!picked} style={optionStyle(o,quiz[idx].q.ar)}>{o}</button>)}
     </div>
    </div>
   :stage==='situations'?<div style={{...card,display:'flex',flexDirection:'column',alignItems:'center',gap:12}}>
     {counter}
     <IconTile size={88}>🧭</IconTile>
     <h2 className="text-2xl font-black text-center" style={{margin:0}}>{situations[idx].promptAr}</h2>
     <p style={{margin:0,fontSize:13,opacity:.7}}>{situations[idx].promptEn}</p>
     <p style={{margin:0,fontSize:14,opacity:.85}}>اختار الجملة الألمانية الصح</p>
     <div className="grid gap-2 w-full">
      {situations[idx].options.map(o=><button key={o} lang="de" dir="ltr" onClick={()=>pickOption(o,situations[idx].answer)} disabled={!!picked} style={optionStyle(o,situations[idx].answer)}>{o}</button>)}
     </div>
    </div>
   :stage==='dialogue'?<div style={{...card,display:'flex',flexDirection:'column',alignItems:'center',gap:12}}>
     {counter}
     <div dir="rtl" style={{width:'100%',display:'flex',flexDirection:'column',gap:10}}>
      {dialogue.slice(0,idx+1).map((line,i)=>{
       const officer=i%2===0;
       return <div key={i} style={{alignSelf:officer?'flex-start':'flex-end',maxWidth:'88%',display:'flex',gap:8,alignItems:'flex-end',flexDirection:officer?'row':'row-reverse'}}>
        <span aria-hidden style={{fontSize:26}}>{officer?'👮':'🧳'}</span>
        <div style={{borderRadius:18,padding:'10px 14px',background:officer?'rgba(29,78,216,.35)':'rgba(245,166,35,.2)',border:'1.5px solid '+(officer?'rgba(120,160,255,.5)':'rgba(245,166,35,.55)'),opacity:i===idx?1:.55}}>
         <p lang="de" dir="ltr" style={{margin:0,fontWeight:800,fontSize:17}}>{line.de}</p>
         <p style={{margin:'2px 0 0',fontSize:13,opacity:.85}}>{line.ar}</p>
        </div>
       </div>})}
     </div>
     <div className="flex gap-3">
      <button onClick={()=>speakGerman(dialogue[idx].de)} aria-label="استمع" style={ghostBtn}>🔊 اسمع</button>
      <button onClick={advance} style={goldBtn}>اللي بعده</button>
     </div>
    </div>
   :current?(stage==='sentences'||phase==='speak'?
    <div style={{...card,display:'flex',flexDirection:'column',alignItems:'center',gap:12}}>
     {counter}
     <AdultsSpeech key={`${stage}-${idx}-${phase}`} target={current.de} ar={current.ar} icon={current.icon||(stage==='sentences'?'💬':'🗣️')} onListen={()=>speakGerman(current.de)} onPass={speechPass} onSkip={advance}/>
    </div>
   :<div style={{...card,display:'flex',flexDirection:'column',alignItems:'center',gap:12}}>
     {counter}
     <IconTile>{current.icon||'🗣️'}</IconTile>
     <p style={{margin:0,fontSize:18,fontWeight:800}}>{current.ar}</p>
     <button onClick={()=>speakGerman(current.de)} aria-label="استمع" style={goldBtn}>🔊 اسمع واكتب</button>
     <div className="w-full" dir="ltr">
      <FrenchGhostInput word={current.de} value={answer} onChange={v=>{setAnswer(v);if(norm(v)===norm(current.de))void checkTyped(v);else if(status!=='idle')setStatus('idle')}} onEnter={()=>void checkTyped(answer)} status={status}/>
     </div>
     <p role="status" className="font-bold" style={{margin:0,color:status==='correct'?'#7ee2a8':status==='wrong'?'#ff9d8f':'transparent'}}>{status==='correct'?'صحيح!':status==='wrong'?'جرّب تاني.':'.'}</p>
    </div>):null}
  </div>
 </main>;
}

export default function AdultsLesson(){return <Suspense fallback={<main className="min-h-screen" style={{background:'#0b1d26'}}/>}><LessonInner/></Suspense>}
