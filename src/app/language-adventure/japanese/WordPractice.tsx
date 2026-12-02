'use client';
import WordSequence from '../WordSequence';
import {WordVisual} from './WordVisual';
import SpeechPractice from './SpeechPractice';
import {speakPractice,stopPracticeAudio} from './japaneseAudio';
export default function WordPractice(props:{items:{text:string;ar:string;pinyin?:string;art?:string}[];mobile:boolean;onDone:()=>void}){return <WordSequence {...props} autoSpeech locale='ja-JP' characters='' Visual={WordVisual} Speech={SpeechPractice} speak={speakPractice} stop={stopPracticeAudio}/>;}
