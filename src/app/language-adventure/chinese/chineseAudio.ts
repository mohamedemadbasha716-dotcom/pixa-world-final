'use client';
import manifest from '@/lib/languageAdventure/audio/zh-manifest.json';
let audio:HTMLAudioElement|null=null;
export function stopPracticeAudio(){audio?.pause();audio=null;window.speechSynthesis?.cancel()}
export async function speakPractice(text:string){stopPracticeAudio();const key=Object.keys(manifest).find(k=>k.toLocaleLowerCase('zh-CN')===text.toLocaleLowerCase('zh-CN'));const status=document.getElementById('identity-audio-status');if(!key){if(status)status.textContent='التسجيل مش متاح. اقرأ الكلمة الظاهرة وكمّل.';return}const clip=(manifest as Record<string,{file:string;spoken:string}>)[key];if(status)status.textContent='التسجيل صوت اصطناعي.';audio=new Audio('/api/language-adventure/assets/audio/'+clip.file);try{await audio.play()}catch(err){const why=(err as DOMException|undefined)?.name;if(why==='AbortError'||why==='NotAllowedError'){if(status)status.textContent='';return}if(status)status.textContent='الصوت لم يعمل. حاول مرة تانية أو كمّل بالنص الظاهر.'}}
