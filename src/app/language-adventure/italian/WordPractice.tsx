'use client';
import WordSequence from '../WordSequence';
import {WordVisual} from './WordVisual';
import SpeechPractice from './ItalianSpeech';
import {speakPractice,stopPracticeAudio} from './italianAudio';
export default function WordPractice(props:{items:{text:string;ar:string;art?:string}[];mobile:boolean;onDone:()=>void}){return <WordSequence {...props} autoSpeech locale='it-IT' characters={'àèéìòóùÀÈÉÌÒÓÙ'} Visual={WordVisual} Speech={SpeechPractice} speak={speakPractice} stop={stopPracticeAudio}/>;}
