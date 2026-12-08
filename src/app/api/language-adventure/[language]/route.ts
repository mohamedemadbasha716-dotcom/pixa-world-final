import {languageIdentity} from '@/lib/languageAdventure/member.server';
import {privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import {allowedLessons,filterCourse} from '@/lib/languageAdventure/entitlement.server';
import audio from '@/lib/languageAdventure/audio/fr-manifest.json';
import turkish from '@/lib/languageAdventure/turkish.mjs';
import turkishAudio from '@/lib/languageAdventure/audio/tr-manifest.json';
import japanese from '@/lib/languageAdventure/japanese.mjs';
import japaneseAudio from '@/lib/languageAdventure/audio/ja-manifest.json';
import chinese from '@/lib/languageAdventure/chinese.mjs';
import chineseAudio from '@/lib/languageAdventure/audio/zh-manifest.json';
import russian from '@/lib/languageAdventure/russian.mjs';
import russianAudio from '@/lib/languageAdventure/audio/ru-manifest.json';
import italian from '@/lib/languageAdventure/italian.mjs';
import italianAudio from '@/lib/languageAdventure/audio/it-manifest.json';
import french from '@/lib/languageAdventure/french.mjs';
export async function GET(request:Request,{params}:{params:Promise<{language:string}>}){try{const {actor}=await languageIdentity(request,true);const {language}=await params;if(!['fr','it','ru','zh','ja','tr'].includes(language))return Response.json({error:'not_found'},{status:404,headers:privateHeaders});const course:any=language==='tr'?{...turkish,audio:turkishAudio}:language==='ja'?{...japanese,audio:japaneseAudio}:language==='zh'?{...chinese,audio:chineseAudio}:language==='ru'?{...russian,audio:russianAudio}:language==='it'?{...italian,audio:italianAudio}:{...french,audio};if(actor.isAdmin)return Response.json(course,{headers:privateHeaders});return Response.json(filterCourse(language,course,await allowedLessons(actor.id,language)),{headers:privateHeaders});}catch(error){return Response.json({error:'owner_preview_unavailable'},{status:errorStatus(error),headers:privateHeaders});}}
