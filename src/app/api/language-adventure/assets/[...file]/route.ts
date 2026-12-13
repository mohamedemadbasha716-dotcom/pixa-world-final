import {after} from 'next/server';
import {languageIdentity} from '@/lib/languageAdventure/member.server';
import {trackAudioBytes} from '@/lib/usageTracking';
import {privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import {allowedLessons,audioAllowed} from '@/lib/languageAdventure/entitlement.server';
import audio from '@/lib/languageAdventure/audio/fr-data.json';
import turkishAudio from '@/lib/languageAdventure/audio/tr-data.json';
import japaneseAudio from '@/lib/languageAdventure/audio/ja-data.json';
import chineseAudio from '@/lib/languageAdventure/audio/zh-data.json';
import russianAudio from '@/lib/languageAdventure/audio/ru-data.json';
import italianAudio from '@/lib/languageAdventure/audio/it-data.json';
import art from '../../../../../../3-english-adventure-art.json';
import {mapTwoResources} from '@/lib/englishAdventure/mapTwo.server';
export async function GET(request:Request,{params}:{params:Promise<{file:string[]}>}){try{const {actor}=await languageIdentity(request,true);const key=(await params).file.join('/');if(key.startsWith('audio/')){const name=key.slice(6);const selected=name.startsWith('tr-')?turkishAudio:name.startsWith('ja-')?japaneseAudio:name.startsWith('zh-')?chineseAudio:name.startsWith('ru-')?russianAudio:name.startsWith('it-')?italianAudio:audio;if(!Object.hasOwn(selected,name))return new Response('Not found',{status:404,headers:privateHeaders});if(!actor.isAdmin){const code=name.startsWith('tr-')?'tr':name.startsWith('ja-')?'ja':name.startsWith('zh-')?'zh':name.startsWith('ru-')?'ru':name.startsWith('it-')?'it':'fr';if(!audioAllowed(code,name,await allowedLessons(actor.id,code)))return new Response('Locked',{status:403,headers:privateHeaders});}const audioBytes=Buffer.from((selected as Record<string,string>)[name],'base64');after(async () => { await trackAudioBytes(audioBytes.length); });return new Response(audioBytes,{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':'audio/mpeg'}});}const assets:Record<string,string>={...art.assets,...mapTwoResources.assets};if(!key.endsWith('.webp')||!Object.hasOwn(assets,key))return new Response('Not found',{status:404,headers:privateHeaders});return new Response(Buffer.from(assets[key],'base64'),{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':'image/webp'}});}catch(error){return new Response('Unavailable',{status:errorStatus(error),headers:privateHeaders});}}
