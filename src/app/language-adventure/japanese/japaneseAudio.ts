'use client';
import manifest from '@/lib/languageAdventure/audio/ja-manifest.json';
let audio:HTMLAudioElement|null=null;
export function stopPracticeAudio(){audio?.pause();audio=null;window.speechSynthesis?.cancel()}
export async function speakPractice(text:string){stopPracticeAudio();const key=Object.keys(manifest).find(k=>k.toLocaleLowerCase('ja-JP')===text.toLocaleLowerCase('ja-JP'));const status=document.getElementById('identity-audio-status');if(!key){if(status)status.textContent='التسجيل مش متاح. اقرأ الكلمة الظاهرة وكمّل.';return}const clip=(manifest as Record<string,{file:string;spoken:string}>)[key];if(status)status.textContent='التسجيل الاصطناعي: '+clip.spoken;audio=new Audio('/api/language-adventure/assets/audio/'+clip.file);try{await audio.play()}catch{if(status)status.textContent='الصوت لم يعمل. حاول مرة تانية أو كمّل بالنص الظاهر.'}}
