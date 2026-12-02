'use client';
// French copy of the English speaking step: the word card with its picture and one microphone button. No consent checkbox and no
// "do you want the mic" step. The browser asks for microphone permission only after the child presses the
// mic button; nothing starts by itself. Two attempts of about 3 seconds each, then a skip with no points.
// Recognition is text matching of the browser's own result, never a pronunciation score. Pixa stores no audio or transcript.
import {useEffect,useRef,useState,type ReactNode} from 'react';
import {Mic,Volume2} from 'lucide-react';
import {createSpeechController,type SpeechState} from '@/lib/speechPractice';
import {stopSpeaking} from '@/lib/audio/speech';
import {speakPractice,stopPracticeAudio} from './turkishAudio';

const IDLE:SpeechState={kind:'idle',message:'اضغط على المايك وقول الكلمة.'};

export default function TurkishSpeech({target:word,onReady,onOutcome,visual,color='#ff7ac6'}:{target:string;locale?:string;onReady?:(ready:boolean)=>void;onOutcome?:(o:'matched'|'technical-skip')=>void;visual?:ReactNode;color?:string}){
 const [state,setState]=useState<SpeechState>(IDLE);
 const skipOnce=useRef(false),generation=useRef(0),advance=useRef<ReturnType<typeof setTimeout>|null>(null);
 const controller=useRef<ReturnType<typeof createSpeechController>|null>(null);
 const onNext=(o?:'success'|'skip')=>{if(o==='skip')onOutcome?.('technical-skip');else onOutcome?.('matched');onReady?.(true)};const cb=useRef({onNext});cb.current={onNext};
 useEffect(()=>{
  const id=++generation.current;skipOnce.current=false;setState(IDLE);onReady?.(false);
  controller.current=createSpeechController({
   Recognition:(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition,target:word,locale:'tr-TR',
   onState:s=>{if(id!==generation.current)return;setState(s);if(s.kind==='success')advance.current=setTimeout(()=>{if(id===generation.current)cb.current.onNext('success')},650);}
  });
  return()=>{generation.current++;controller.current?.cancel();if(advance.current)clearTimeout(advance.current);stopPracticeAudio();};
 },[word]);
 useEffect(()=>{const hide=()=>{if(document.hidden){controller.current?.cancel();setState(s=>s.kind==='listening'?{kind:'idle',message:'المحاولة اتوقفت لما خرجت من الصفحة. اضغط على المايك للمحاولة.'}:s);}};document.addEventListener('visibilitychange',hide);return()=>document.removeEventListener('visibilitychange',hide)},[]);
 const start=()=>{if(state.kind==='success'||state.kind==='listening')return;stopPracticeAudio();stopSpeaking();document.querySelectorAll('audio').forEach(a=>a.pause());window.speechSynthesis?.cancel();setState({kind:'listening',message:'بنفتح المايك... وافق على إذن المتصفح لو ظهر.'});controller.current?.start();};
 const skip=()=>{if(skipOnce.current||!['skip','blocked'].includes(state.kind))return;skipOnce.current=true;controller.current?.cancel();setState({kind:'success',message:'تم تخطّي تدريب الكلام من غير نقاط.'});cb.current.onNext('skip');};
 const listening=state.kind==='listening';
 return <section data-speech-flow="direct-mic" dir="rtl" className="speech-practice" style={{width:'100%',maxWidth:380,margin:'8px auto',padding:'14px 16px',borderRadius:'1.5rem',background:'rgba(20,15,55,0.82)',backdropFilter:'blur(24px) saturate(160%)',WebkitBackdropFilter:'blur(24px) saturate(160%)',border:'2px solid rgba(255,255,255,0.22)',boxShadow:`0 20px 60px rgba(0,0,0,.5), 0 0 40px ${color}33`,color:'#fff',textAlign:'center',boxSizing:'border-box'}}>
  <div style={{display:'inline-block',padding:'6px 16px',borderRadius:16,background:'linear-gradient(135deg, rgba(255,255,255,.95), rgba(245,245,255,.9))',color:'#1f2937',fontWeight:900,fontSize:14}}>جرّب الكلمة بصوتك</div>
  {visual&&<div style={{display:'flex',justifyContent:'center',margin:'10px 0 2px'}}>{visual}</div>}
  <p lang="tr-TR" dir="ltr" style={{fontSize:30,fontWeight:900,overflowWrap:'anywhere',margin:'6px 0 8px'}}>{word}</p>
  <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:14}}>
   <button type="button" aria-label="اسمع الكلمة" onClick={()=>{controller.current?.cancel();setState(s=>s.kind==='success'?s:{kind:'idle',message:'اسمع الكلمة، وبعدها اضغط على المايك.'});speakPractice(word)}} style={{width:48,height:48,borderRadius:'50%',background:'linear-gradient(135deg,#fbbf24,#f59e0b)',color:'#172554',display:'flex',alignItems:'center',justifyContent:'center',border:'2px solid #fde68a'}}><Volume2 size={22} aria-hidden="true"/></button>
   <button type="button" aria-label="ابدأ المايك" disabled={listening||state.kind==='success'} onClick={start} style={{width:64,height:64,borderRadius:'50%',background:listening?'#b91c1c':'linear-gradient(135deg,#8b5cf6,#6d28d9)',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',border:'3px solid rgba(255,255,255,.7)',boxShadow:listening?'0 0 0 8px rgba(185,28,28,.35)':'0 8px 24px rgba(109,40,217,.6)'}}><Mic size={28} aria-hidden="true"/></button>
  </div>
  <p role="status" aria-live="polite" data-speech-state={state.kind} style={{fontSize:14,lineHeight:1.7,minHeight:44,margin:'10px 0 4px'}}>{state.message}</p>
  {state.heard&&<p lang="tr-TR" dir="ltr" style={{fontSize:13,overflowWrap:'anywhere',margin:'0 0 4px'}}>سمعت: {state.heard}</p>}
  {(state.kind==='skip'||state.kind==='blocked')&&<button type="button" onClick={skip} aria-label="تخطّي التدريب بدون نقاط" style={{padding:'10px 18px',minHeight:44,borderRadius:16,background:'#334155',color:'#fff',fontWeight:800,margin:'2px 0 6px'}}>تخطّي، من غير نقاط ⏭️</button>}
  <p style={{fontSize:11,lineHeight:1.6,color:'#cbd5e1',margin:'6px 0 0'}}>المتصفح ممكن يبعت الصوت لخدمة التعرف التابعة له. بيكسا مبتحفظش الصوت ولا النص. ده تدريب على الكلمة المسموعة، مش تقييم لدقة النطق.</p>
 </section>;
}
