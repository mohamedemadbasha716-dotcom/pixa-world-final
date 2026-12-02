'use client';
import {useEffect,useRef,useState} from 'react';
import {createSpeechController,SpeechState} from '@/lib/speechPractice';
import {stopSpeaking} from '@/lib/audio/speech';
import {stopAdultsAudio} from './adultsAudio';

// Adults World speak stage. Layout follows the owner's spec (Kids World
// pattern): word picture/icon on top, speaker button under it, mic directly
// under that. One tap on the mic starts recording immediately - no start
// screen, no explainer card. After two missed attempts (or a technical
// block) a skip button appears. Success auto-advances.
export default function AdultsSpeech({target,ar,icon,onListen,onPass,onSkip}:{target:string;ar:string;icon:string;onListen:()=>void;onPass:()=>void;onSkip:()=>void}){
 const [state,setState]=useState<SpeechState>({kind:'idle',message:'اضغط المايك وقولها.'});
 const controller=useRef<ReturnType<typeof createSpeechController>|null>(null);
 const gen=useRef(0),advanceTimer=useRef<ReturnType<typeof setTimeout>|null>(null),cb=useRef({onPass,onSkip});cb.current={onPass,onSkip};
 useEffect(()=>{const id=++gen.current;
  setState({kind:'idle',message:'اضغط المايك وقولها.'});
  controller.current=createSpeechController({Recognition:(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition,target,locale:'de-DE',onState:s=>{
   if(id!==gen.current)return;setState(s);
   if(s.kind==='success')advanceTimer.current=setTimeout(()=>{if(id===gen.current)cb.current.onPass()},650);
  }});
  return()=>{gen.current++;controller.current?.cancel();if(advanceTimer.current)clearTimeout(advanceTimer.current);};
 },[target]);
 useEffect(()=>{const hide=()=>{if(document.hidden){controller.current?.cancel();setState(s=>s.kind==='listening'?{kind:'idle',message:'المحاولة اتوقفت لما خرجت من الصفحة. اضغط المايك للمحاولة.'}:s)}};document.addEventListener('visibilitychange',hide);return()=>document.removeEventListener('visibilitychange',hide)},[]);
 const start=()=>{if(state.kind==='listening'||state.kind==='success')return;
  stopAdultsAudio();stopSpeaking();document.querySelectorAll('audio').forEach(a=>a.pause());window.speechSynthesis?.cancel();
  setState({kind:'listening',message:'بنفتح المايك... وافق على إذن المتصفح لو ظهر.'});controller.current?.start();};
 const skip=()=>{if(!['skip','blocked'].includes(state.kind))return;controller.current?.cancel();cb.current.onSkip();};
 const listening=state.kind==='listening';
 return <div dir="rtl" className="w-full flex flex-col items-center gap-3" data-adults-speech>
  <div aria-hidden style={{width:104,height:104,borderRadius:32,display:'flex',alignItems:'center',justifyContent:'center',fontSize:56,background:'linear-gradient(145deg,#1d4ed8,#0f2a4a)',border:'2px solid rgba(245,166,35,.55)',boxShadow:'0 10px 30px rgba(0,0,0,.45)'}}>{icon}</div>
  <h2 lang="de" dir="ltr" className="text-3xl font-black" style={{margin:0}}>{target}</h2>
  <p className="opacity-80" style={{margin:0}}>{ar}</p>
  <button type="button" onClick={onListen} aria-label="اسمع الكلمة" className="rounded-full px-6 py-2 font-black" style={{background:'#f5a623',color:'#12333f',minHeight:44}}>🔊 اسمع</button>
  <button type="button" onClick={start} disabled={listening||state.kind==='success'} aria-label="الميكروفون: اضغط واتكلم" aria-pressed={listening}
   style={{width:88,height:88,borderRadius:'50%',border:'none',cursor:'pointer',fontSize:38,color:'#fff',
    background:listening?'#b91c1c':state.kind==='success'?'#2f9e63':'linear-gradient(145deg,#7c3aed,#4c1d95)',
    boxShadow:listening?'0 0 0 10px rgba(185,28,28,.25),0 8px 24px rgba(0,0,0,.4)':'0 8px 24px rgba(0,0,0,.4)',
    animation:listening?'adults-mic-pulse 1.2s ease-in-out infinite':'none'}}>
   {state.kind==='success'?'✓':'🎤'}
  </button>
  <style>{'@keyframes adults-mic-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}'}</style>
  <p role="status" aria-live="polite" data-speech-state={state.kind} style={{fontSize:14,minHeight:22,margin:0,color:state.kind==='success'?'#7ee2a8':'#e5e7eb'}}>{state.message}</p>
  {state.heard&&state.kind!=='success'&&<p lang="de" dir="ltr" style={{fontSize:13,opacity:.75,margin:0}}>سمعت: {state.heard}</p>}
  {(state.kind==='skip'||state.kind==='blocked')&&<button type="button" onClick={skip} aria-label="تخطّي التدريب بدون نقاط" style={{padding:'12px 22px',minHeight:48,borderRadius:16,border:'2px solid rgba(255,255,255,.35)',background:'rgba(255,255,255,.08)',color:'#fff',fontWeight:800}}>تخطّي، من غير نقاط ⏭️</button>}
 </div>;
}
