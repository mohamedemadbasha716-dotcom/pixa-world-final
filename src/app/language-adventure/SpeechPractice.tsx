'use client';
import SpeechAttempt from '@/components/SpeechAttempt';
export default function SpeechPractice({target,locale,onReady,onOutcome}:{target:string;locale:string;onReady?:(ready:boolean)=>void;onOutcome?:(outcome:'matched'|'technical-skip')=>void}){return <SpeechAttempt target={target} locale={locale} onReady={ready=>{if(!ready)onReady?.(false)}} onSuccess={()=>{onOutcome?.('matched');onReady?.(true)}} onSkip={()=>{onOutcome?.('technical-skip');onReady?.(true)}}/>;}
