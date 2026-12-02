'use client';
import {useSavedStage} from '@/lib/adventure/use-stage';
import SpeechAttempt from '@/components/SpeechAttempt';
import {speakPractice,stopPracticeAudio} from './japaneseAudio';
export default function OptionalSpeech({word,onNext,taskId}:{word:string;onNext:()=>void;taskId?:string}){const persistence=useSavedStage();return <SpeechAttempt target={word} locale="ja-JP" onSuccess={async()=>{if(await persistence.verify(word,undefined,taskId))onNext()}} onSkip={async()=>{if(await persistence.verify(word,'technical-skip',taskId))onNext()}} onListen={()=>speakPractice(word)} stopAudio={stopPracticeAudio}/>;}
