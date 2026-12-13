'use client';
import { audioEngine } from '@/lib/audio/engine';
import manifest from '@/lib/adultsWorld/audio/de-manifest.json';

let audio:HTMLAudioElement|null=null;
export function stopAdultsAudio(){audio?.pause();audio=null;window.speechSynthesis?.cancel()}

/** Narrator says just the word/sentence, using the Piper recording. */
export async function speakGerman(text:string){
 stopAdultsAudio();
 const clip=(manifest as Record<string,{file:string;spoken:string}>)[text];
 const status=document.getElementById('adults-audio-status');
 if(!clip){if(status)status.textContent='التسجيل مش متاح. اقرأ النص الظاهر وكمّل.';return}
 if(status)status.textContent='التسجيل الاصطناعي: '+clip.spoken;
 audio=new Audio('/api/adults-world/assets/audio/'+clip.file);
 try{await audio.play()}catch(err){const why=(err as DOMException|undefined)?.name;if(why==='AbortError'||why==='NotAllowedError'){if(status)status.textContent='';return}if(status)status.textContent='الصوت لم يعمل. حاول مرة تانية أو كمّل بالنص الظاهر.'}
}

/** Reward chime on every correct answer, on the shared engine (mute aware, ducks the music). */
export function playAdultsChime(){
  audioEngine.playSfx('correct');
}
