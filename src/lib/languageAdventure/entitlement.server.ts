import {activeChild,childArg} from '../childProfile.server';
import 'server-only';
import {database} from '@/lib/englishAdventure/server';
import french from './french.mjs';
import italian from './italian.mjs';
import russian from './russian.mjs';
import chinese from './chinese.mjs';
import japanese from './japanese.mjs';
import turkish from './turkish.mjs';
import frAudio from './audio/fr-manifest.json';
import itAudio from './audio/it-manifest.json';
import ruAudio from './audio/ru-manifest.json';
import zhAudio from './audio/zh-manifest.json';
import jaAudio from './audio/ja-manifest.json';
import trAudio from './audio/tr-manifest.json';
import {frenchAlphabet} from '@/app/language-adventure/alphabet';
import {italianAlphabet} from '@/app/language-adventure/italian/alphabet';
import {russianAlphabet} from '@/app/language-adventure/russian/alphabet';
import {turkishAlphabet} from '@/app/language-adventure/turkish/alphabet';
import {chineseAlphabet} from '@/app/language-adventure/chinese/alphabet';
import {japaneseAlphabet} from '@/app/language-adventure/japanese/alphabet';
type Course={maps:{lessons:{id:string}[]}[]};
const sources:Record<string,{course:Course;audio:Record<string,{file:string}>}>={fr:{course:french,audio:frAudio},it:{course:italian,audio:itAudio},ru:{course:russian,audio:ruAudio},zh:{course:chinese,audio:zhAudio},ja:{course:japanese,audio:jaAudio},tr:{course:turkish,audio:trAudio}} as never;
// audio file -> lessons whose own text uses it. Files used by no lesson text (letters, numbers, shared prompts) stay ungated.
const owners:Record<string,Map<string,Set<string>>>={};
for(const [code,{course,audio}] of Object.entries(sources)){const map=new Map<string,Set<string>>();
 for(const m of course.maps)for(const l of m.lessons){const strings:string[]=[];(function walk(x:unknown){if(typeof x==='string')strings.push(x);else if(x&&typeof x==='object')Object.values(x).forEach(walk)})(l);
  for(const s of strings)if(Object.hasOwn(audio,s)){const f=audio[s].file;if(!map.has(f))map.set(f,new Set());map.get(f)!.add(l.id)}}
 owners[code]=map}
// Clips the alphabet drill plays. The alphabet is part of lesson 1, so they stay
// playable even when the same word also appears in a later lesson's text. Without
// this, a learner in lesson 1 gets 403 on exactly the letters whose example word
// first shows up in a later lesson (fr l and o, twelve Turkish letters).
const alphabetClips:Record<string,Set<string>>={};
{
 const rows=(x:unknown)=>x as unknown as string[][];
 const put=(code:string,files:(string|undefined)[])=>{alphabetClips[code]=new Set(files.filter((f):f is string=>typeof f==='string'&&f.length>0))};
 const low=(x:string)=>x.toLocaleLowerCase();
 put('fr',rows(frenchAlphabet).flatMap(([l])=>['fr-letter-'+low(l)+'-iso2.mp3','fr-alpha-'+low(l)+'.mp3']).concat('fr-letter-k2-iso2.mp3'));
 put('it',rows(italianAlphabet).flatMap(([l])=>['it-letter-'+low(l)+'-iso2.mp3','it-alpha-'+low(l)+'.mp3']));
 put('ru',rows(russianAlphabet).flatMap(([l])=>['ru-letter-'+low(l)+'.mp3','ru-alpha-'+low(l)+'.mp3']));
 put('tr',rows(turkishAlphabet).flatMap(([, , w],i)=>['tr-letter-'+String(i+1).padStart(2,'0')+'.mp3',(trAudio as Record<string,{file:string}>)[w]?.file]));
 put('zh',rows(chineseAlphabet).flatMap(([, h])=>[(zhAudio as Record<string,{file:string}>)[h]?.file]));
 put('ja',rows(japaneseAlphabet).flatMap(([, , , w])=>[(jaAudio as Record<string,{file:string}>)[w]?.file]));
}
export function languageCode(file:string){return file.split('-')[0]}
export async function allowedLessons(userId:string,language:string){const {data,error}=await database().rpc('adventure_allowed_lessons',{p_user:userId,p_language:language,...childArg(await activeChild(userId))});if(error||!Array.isArray(data))throw Error('storage_unavailable');return new Set<string>(data.map((r:{lesson_id:string})=>r.lesson_id))}
export function audioAllowed(language:string,file:string,allowed:Set<string>){if(alphabetClips[language]?.has(file))return true;const o=owners[language]?.get(file);return !o||[...o].some(id=>allowed.has(id))}
/** Same maps/lessons order and ids. Locked lessons keep only id, title and locked:true: no goal, items, sentence, meaning, note, scenes or tasks. */
export function filterCourse<T extends {maps:{lessons:{id:string;title?:string}[]}[];audio?:Record<string,{file:string}>}>(language:string,course:T,allowed:Set<string>){
 const maps=course.maps.map(m=>({...m,lessons:m.lessons.map(l=>allowed.has(l.id)?l:{id:l.id,title:l.title,locked:true})}));
 const audio=course.audio?Object.fromEntries(Object.entries(course.audio).filter(([,v])=>audioAllowed(language,v.file,allowed))):undefined;
 return {...course,maps,...(audio?{audio}:{}),entitlement:{filtered:true,allowed:[...allowed]}}}
