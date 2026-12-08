'use client';
import WordSequence from '../WordSequence';
import {WordVisual} from './WordVisual';
import SpeechPractice from './SpeechPractice';
import {speakPractice,stopPracticeAudio} from './chineseAudio';
export default function WordPractice(props:{items:{text:string;ar:string;pinyin?:string;art?:string}[];mobile:boolean;onDone:()=>void;gems?:number}){return <WordSequence {...props} autoSpeech locale='zh-CN' characters='' Visual={WordVisual} Speech={SpeechPractice} speak={speakPractice} stop={stopPracticeAudio}/>;}
