'use client';
import WordSequence from './WordSequence';
import {WordVisual} from './WordVisual';
import SpeechPractice from './FrenchSpeech';
import {speakPractice,stopPracticeAudio} from './frenchAudio';
export default function WordPractice(props:{items:{text:string;ar:string;art?:string}[];mobile:boolean;onDone:()=>void;onProgress?:(p:{step:number;total:number})=>void}){return <WordSequence autoSpeech {...props} locale='fr-FR' characters={'àâæçéèêëîïôœùûüÿÀÂÆÇÉÈÊËÎÏÔŒÙÛÜŸ'} Visual={WordVisual} Speech={SpeechPractice} speak={speakPractice} stop={stopPracticeAudio}/>;}
