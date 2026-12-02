'use client';
import WordSequence from '../WordSequence';
import {WordVisual} from './WordVisual';
import SpeechPractice from './TurkishSpeech';
import {speakPractice,stopPracticeAudio} from './turkishAudio';
export default function WordPractice(props:{items:{text:string;ar:string;art?:string}[];mobile:boolean;onDone:()=>void}){return <WordSequence {...props} autoSpeech locale='tr-TR' characters={'çğıiöşüÇĞIİÖŞÜ'} Visual={WordVisual} Speech={SpeechPractice} speak={speakPractice} stop={stopPracticeAudio}/>;}
