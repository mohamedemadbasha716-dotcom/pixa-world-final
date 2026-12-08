'use client';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import {createSpeechController,SpeechState} from '@/lib/speechPractice';
import {stopSpeaking} from '@/lib/audio/speech';
import {stopPracticeAudio as stopEnglish} from '@/app/english-identity/audio';
import {stopPracticeAudio as stopFrench} from '@/app/language-adventure/frenchAudio';
import {stopPracticeAudio as stopItalian} from '@/app/language-adventure/italian/italianAudio';
import {stopPracticeAudio as stopRussian} from '@/app/language-adventure/russian/russianAudio';
import {stopPracticeAudio as stopTurkish} from '@/app/language-adventure/turkish/turkishAudio';
import {stopPracticeAudio as stopChinese} from '@/app/language-adventure/chinese/chineseAudio';
import {stopPracticeAudio as stopJapanese} from '@/app/language-adventure/japanese/japaneseAudio';

export default function SpeechAttempt({target,locale,onSuccess,onSkip,onReady,onListen,stopAudio,visual}:{target:string;locale:string;onSuccess?:()=>void;onSkip?:()=>void;onReady?:(ready:boolean)=>void;onListen?:()=>void;stopAudio?:()=>void;visual?:ReactNode}){
 const [state,setState]=useState<SpeechState>({kind:'idle',message:'اضغط المايك وقول الكلمة.'});
 const skipOnce=useRef(false);
 const controller=useRef<ReturnType<typeof createSpeechController>|null>(null),generation=useRef(0),advance=useRef<ReturnType<typeof setTimeout>|null>(null),callbacks=useRef({onSuccess,onSkip,onReady,stopAudio});callbacks.current={onSuccess,onSkip,onReady,stopAudio};
 useEffect(()=>{const id=++generation.current;skipOnce.current=false;setState({kind:'idle',message:'اضغط المايك وقول الكلمة.'});callbacks.current.onReady?.(false);controller.current=createSpeechController({Recognition:(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition,target,locale,onState:s=>{if(id!==generation.current)return;setState(s);if(s.kind==='success'){callbacks.current.onReady?.(true);if(callbacks.current.onSuccess)advance.current=setTimeout(()=>{if(id===generation.current)callbacks.current.onSuccess?.();},650);}}});return()=>{generation.current++;controller.current?.cancel();if(advance.current)clearTimeout(advance.current);callbacks.current.stopAudio?.();};},[target,locale]);
 useEffect(()=>{const hide=()=>{if(document.hidden){controller.current?.cancel();setState(s=>s.kind==='listening'?{kind:'idle',message:'المحاولة اتوقفت لما خرجت من الصفحة. اضغط المايك للمحاولة.'}:s);}};document.addEventListener('visibilitychange',hide);return()=>document.removeEventListener('visibilitychange',hide);},[]);
 const start=()=>{if(state.kind==='success'||state.kind==='listening')return;callbacks.current.stopAudio?.();stopSpeaking();stopEnglish();stopFrench();stopItalian();stopRussian();stopTurkish();stopChinese();stopJapanese();document.querySelectorAll('audio').forEach(a=>a.pause());window.speechSynthesis?.cancel();setState({kind:'listening',message:'بنفتح المايك... وافق على إذن المتصفح لو ظهر.'});controller.current?.start();};
 const skip=()=>{if(skipOnce.current||state.kind==='success')return;skipOnce.current=true;setState({kind:'success',message:'تم تخطّي تدريب الكلام من غير نقاط.'});controller.current?.cancel();callbacks.current.onReady?.(true);callbacks.current.onSkip?.();if(!callbacks.current.onSkip)setState({kind:'success',message:'تم تخطّي تدريب الكلام من غير نقاط.'});};
 return <section data-speech-flow="two-attempt" className="speech-practice" dir="rtl" style={{width:'100%',maxWidth:440,margin:'12px auto',padding:18,borderRadius:24,background:'rgba(15,23,42,.94)',border:'1px solid #a78bfa',color:'#fff',textAlign:'center',boxSizing:'border-box'}}>
 {visual&&<div data-speech-visual style={{display:'flex',justifyContent:'center',marginBottom:8}}>{visual}</div>}
 <h3 style={{fontSize:20,fontWeight:900,margin:'0 0 10px'}}>قولها بصوتك 🎤</h3><p lang={locale} dir="ltr" style={{fontSize:28,fontWeight:800,overflowWrap:'anywhere',margin:'8px 0'}}>{target}</p>
 <p style={{fontSize:12,lineHeight:1.7,color:'#d1d5db'}}>بالضغط على المايك، تستخدم خدمة التعرف بالمتصفح وقد ترسل لها الصوت. بيكسا لا يحفظ الصوت أو النص. ده تدريب، مش تقييم دقة النطق.</p>

 {onListen&&<button type="button" onClick={()=>{controller.current?.cancel();setState(s=>s.kind==='success'?s:{kind:'idle',message:'اسمع الكلمة، وبعدها اضغط المايك.'});onListen();}} style={{padding:'10px 16px',margin:4,borderRadius:14,background:'#fbbf24',color:'#172554',fontWeight:800}}>اسمع الكلمة 🔊</button>}
 <button type="button" aria-label="ابدأ المايك" disabled={state.kind==='listening'||state.kind==='success'} onClick={start} style={{padding:'13px 20px',margin:4,minHeight:48,borderRadius:18,background:state.kind==='listening'?'#b91c1c':'#6d28d9',color:'#fff',fontWeight:900,opacity:1}}>{state.kind==='listening'?'🎤 بسمعك...':state.kind==='retry'?'🎤 جرّب مرّة كمان':'🎤 ابدأ المايك'}</button>
 <p role="status" aria-live="polite" data-speech-state={state.kind} style={{fontSize:14,lineHeight:1.8,minHeight:48,margin:'10px 0'}}>{state.message}</p>
 {state.heard&&<p lang={locale} dir="ltr" style={{fontSize:14,overflowWrap:'anywhere'}}>سمعت: {state.heard}</p>}
 {(state.kind!=='success')&&<button type="button" onClick={skip} aria-label="تخطّي التدريب بدون نقاط" style={{padding:'12px 20px',minHeight:48,borderRadius:16,background:'#334155',color:'#fff',fontWeight:800,position:'sticky',bottom:0,zIndex:9,alignSelf:'center',margin:'10px auto 0'}}>تخطّي، من غير نقاط ⏭️</button>}
 </section>;
}
