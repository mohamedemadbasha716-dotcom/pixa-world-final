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
type Course={maps:{lessons:{id:string}[]}[]};
const sources:Record<string,{course:Course;audio:Record<string,{file:string}>}>={fr:{course:french,audio:frAudio},it:{course:italian,audio:itAudio},ru:{course:russian,audio:ruAudio},zh:{course:chinese,audio:zhAudio},ja:{course:japanese,audio:jaAudio},tr:{course:turkish,audio:trAudio}} as never;
// audio file -> lessons whose own text uses it. Files used by no lesson text (letters, numbers, shared prompts) stay ungated.
const owners:Record<string,Map<string,Set<string>>>={};
for(const [code,{course,audio}] of Object.entries(sources)){const map=new Map<string,Set<string>>();
 for(const m of course.maps)for(const l of m.lessons){const strings:string[]=[];(function walk(x:unknown){if(typeof x==='string')strings.push(x);else if(x&&typeof x==='object')Object.values(x).forEach(walk)})(l);
  for(const s of strings)if(Object.hasOwn(audio,s)){const f=audio[s].file;if(!map.has(f))map.set(f,new Set());map.get(f)!.add(l.id)}}
 owners[code]=map}
export function languageCode(file:string){return file.split('-')[0]}
export async function allowedLessons(userId:string,language:string){const {data,error}=await database().rpc('adventure_allowed_lessons',{p_user:userId,p_language:language});if(error||!Array.isArray(data))throw Error('storage_unavailable');return new Set<string>(data.map((r:{lesson_id:string})=>r.lesson_id))}
export function audioAllowed(language:string,file:string,allowed:Set<string>){const o=owners[language]?.get(file);return !o||[...o].some(id=>allowed.has(id))}
/** Same maps/lessons order and ids. Locked lessons keep only id, title and locked:true: no goal, items, sentence, meaning, note, scenes or tasks. */
export function filterCourse<T extends {maps:{lessons:{id:string;title?:string}[]}[];audio?:Record<string,{file:string}>}>(language:string,course:T,allowed:Set<string>){
 const maps=course.maps.map(m=>({...m,lessons:m.lessons.map(l=>allowed.has(l.id)?l:{id:l.id,title:l.title,locked:true})}));
 const audio=course.audio?Object.fromEntries(Object.entries(course.audio).filter(([,v])=>audioAllowed(language,v.file,allowed))):undefined;
 return {...course,maps,...(audio?{audio}:{}),entitlement:{filtered:true,allowed:[...allowed]}}}
