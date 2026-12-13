'use client';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import {Mic,Volume2} from 'lucide-react';
import {createSpeechController,SpeechState} from '@/lib/speechPractice';
import {stopSpeaking} from '@/lib/audio/speech';
import {stopPracticeAudio as stopEnglish} from '@/app/english-identity/audio';
import {stopPracticeAudio as stopFrench} from '@/app/language-adventure/frenchAudio';
import {stopPracticeAudio as stopItalian} from '@/app/language-adventure/italian/italianAudio';
import {stopPracticeAudio as stopRussian} from '@/app/language-adventure/russian/russianAudio';
import {stopPracticeAudio as stopTurkish} from '@/app/language-adventure/turkish/turkishAudio';
import {stopPracticeAudio as stopChinese} from '@/app/language-adventure/chinese/chineseAudio';
import {stopPracticeAudio as stopJapanese} from '@/app/language-adventure/japanese/japaneseAudio';

/**
 * The speaking card, in the shape the English Adventure card established and that every
 * lesson now uses: white pill with the instruction, emoji tile, the word, a gold speaker
 * circle and a purple mic circle side by side, the status line, then one muted note.
 *
 * The German, Spanish, English-world and Language Adventure lessons all render this one
 * component, so the card cannot drift between languages again. Wording stays each
 * language's own; the colours are the ones the card already used (purple mic, gold speaker).
 */
export default function SpeechAttempt({target,locale,onSuccess,onSkip,onReady,onListen,stopAudio,visual,pillLabel='قولها بصوتك',micColor='#6d28d9',micLight='#8b5cf6',speakerColor='#f59e0b',speakerLight='#fbbf24'}:{
 target:string;locale:string;onSuccess?:()=>void;onSkip?:()=>void;onReady?:(ready:boolean)=>void;onListen?:()=>void;stopAudio?:()=>void;visual?:ReactNode;
 pillLabel?:string;micColor?:string;micLight?:string;speakerColor?:string;speakerLight?:string;
}){
 const [state,setState]=useState<SpeechState>({kind:'idle',message:'اضغط المايك وقول الكلمة.'});
 const skipOnce=useRef(false);
 const controller=useRef<ReturnType<typeof createSpeechController>|null>(null),generation=useRef(0),advance=useRef<ReturnType<typeof setTimeout>|null>(null),callbacks=useRef({onSuccess,onSkip,onReady,stopAudio});callbacks.current={onSuccess,onSkip,onReady,stopAudio};
 useEffect(()=>{const id=++generation.current;skipOnce.current=false;setState({kind:'idle',message:'اضغط المايك وقول الكلمة.'});callbacks.current.onReady?.(false);controller.current=createSpeechController({Recognition:(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition,target,locale,onState:s=>{if(id!==generation.current)return;setState(s);if(s.kind==='success'){callbacks.current.onReady?.(true);if(callbacks.current.onSuccess)advance.current=setTimeout(()=>{if(id===generation.current)callbacks.current.onSuccess?.();},650);}}});return()=>{generation.current++;controller.current?.cancel();if(advance.current)clearTimeout(advance.current);callbacks.current.stopAudio?.();};},[target,locale]);
 useEffect(()=>{const hide=()=>{if(document.hidden){controller.current?.cancel();setState(s=>s.kind==='listening'?{kind:'idle',message:'المحاولة اتوقفت لما خرجت من الصفحة. اضغط المايك للمحاولة.'}:s);}};document.addEventListener('visibilitychange',hide);return()=>document.removeEventListener('visibilitychange',hide);},[]);
 const start=()=>{if(state.kind==='success'||state.kind==='listening')return;callbacks.current.stopAudio?.();stopSpeaking();stopEnglish();stopFrench();stopItalian();stopRussian();stopTurkish();stopChinese();stopJapanese();document.querySelectorAll('audio').forEach(a=>a.pause());window.speechSynthesis?.cancel();setState({kind:'listening',message:'بنفتح المايك... وافق على إذن المتصفح لو ظهر.'});controller.current?.start();};
 const listen=()=>{controller.current?.cancel();setState(s=>s.kind==='success'?s:{kind:'idle',message:'اسمع الكلمة، وبعدها اضغط على المايك.'});onListen?.();};
 const skip=()=>{if(skipOnce.current||state.kind==='success')return;skipOnce.current=true;setState({kind:'success',message:'تم تخطّي تدريب الكلام من غير نقاط.'});controller.current?.cancel();callbacks.current.onReady?.(true);callbacks.current.onSkip?.();if(!callbacks.current.onSkip)setState({kind:'success',message:'تم تخطّي تدريب الكلام من غير نقاط.'});};
 const listening=state.kind==='listening';
 return <section data-speech-flow="two-attempt" dir="rtl" className="speech-practice" style={{width:'100%',maxWidth:380,margin:'8px auto',padding:'14px 16px',borderRadius:'1.5rem',background:'rgba(20,15,55,0.82)',backdropFilter:'blur(24px) saturate(160%)',WebkitBackdropFilter:'blur(24px) saturate(160%)',border:'2px solid rgba(255,255,255,0.22)',boxShadow:`0 20px 60px rgba(0,0,0,.5), 0 0 40px ${micColor}33`,color:'#fff',textAlign:'center',boxSizing:'border-box'}}>
  <div style={{display:'inline-block',padding:'6px 16px',borderRadius:16,background:'linear-gradient(135deg, rgba(255,255,255,.95), rgba(245,245,255,.9))',color:'#1f2937',fontWeight:900,fontSize:14}}>{pillLabel}</div>
  {visual&&<div style={{display:'flex',justifyContent:'center',margin:'10px 0 2px'}}>
   <div aria-hidden="true" data-speech-visual style={{width:96,height:96,borderRadius:20,display:'flex',alignItems:'center',justifyContent:'center',fontSize:58,background:'rgba(255,255,255,.1)',border:`2px solid ${micColor}88`}}>{visual}</div>
  </div>}
  <p lang={locale} dir="ltr" style={{fontSize:30,fontWeight:900,overflowWrap:'anywhere',margin:'6px 0 8px'}}>{target}</p>
  <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:14}}>
   <button type="button" aria-label="اسمع الكلمة" onClick={listen} style={{width:48,height:48,borderRadius:'50%',background:`linear-gradient(135deg,${speakerLight},${speakerColor})`,color:'#172554',display:'flex',alignItems:'center',justifyContent:'center',border:'2px solid #fde68a'}}><Volume2 size={22} aria-hidden="true"/></button>
   <button type="button" aria-label="ابدأ المايك" disabled={listening||state.kind==='success'} onClick={start} style={{width:64,height:64,borderRadius:'50%',background:listening?'#b91c1c':`linear-gradient(135deg,${micLight},${micColor})`,color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',border:'3px solid rgba(255,255,255,.7)',boxShadow:listening?'0 0 0 8px rgba(185,28,28,.35)':'0 8px 24px rgba(109,40,217,.6)'}}><Mic size={28} aria-hidden="true"/></button>
  </div>
  <p role="status" aria-live="polite" data-speech-state={state.kind} style={{fontSize:14,lineHeight:1.7,minHeight:44,margin:'10px 0 4px'}}>{state.message}</p>
  {state.heard&&<p lang={locale} dir="ltr" style={{fontSize:13,overflowWrap:'anywhere',margin:'0 0 4px'}}>سمعت: {state.heard}</p>}
  {(state.kind==='skip'||state.kind==='blocked')&&<button type="button" onClick={skip} aria-label="تخطّي التدريب بدون نقاط" style={{padding:'10px 18px',minHeight:44,borderRadius:16,background:'#334155',color:'#fff',fontWeight:800,margin:'2px 0 6px'}}>تخطّي، من غير نقاط ⏭️</button>}
  <p style={{fontSize:11,lineHeight:1.6,color:'#cbd5e1',margin:'6px 0 0'}}>بالضغط على المايك، تستخدم خدمة التعرف بالمتصفح وقد ترسل لها الصوت. بيكسا لا يحفظ الصوت أو النص. ده تدريب، مش تقييم دقة النطق.</p>
 </section>;
}
