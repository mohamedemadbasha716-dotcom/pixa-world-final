import {after} from 'next/server';
import {trackAudioBytes} from '@/lib/usageTracking';
import recorded from '../../../../../../4-english-adventure-audio.json';
import art from '../../../../../../3-english-adventure-art.json';
import grade2MapArt from '../../../../../../8-grade2-map-art.json';
import grade3MapArt from '../../../../../../9-grade3-map-art.json';
import grade4MapArt from '../../../../../../10-grade4-map-art.json';
import grade5MapArt from '../../../../../../11-grade5-map-art.json';
import {mapTwoResources} from '@/lib/englishAdventure/mapTwo.server';
import {englishResources} from '@/lib/englishAdventure/resources.server';
import {identity,privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
export const runtime='nodejs';
export async function GET(request:Request,{params}:{params:Promise<{file:string[]}>}){
 try{const file=(await params).file.join('/');/* public bundled art and audio: a guest must see and hear station 1 */
 if(Object.hasOwn(recorded.assets,file)){const recBytes=Buffer.from(recorded.assets[file as keyof typeof recorded.assets],'base64');after(async () => { await trackAudioBytes(recBytes.length); });return new Response(recBytes,{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':'audio/mpeg'}});}
 if(Object.hasOwn(art.assets,file)){return new Response(Buffer.from(art.assets[file as keyof typeof art.assets],'base64'),{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':'image/webp'}});}
 if(Object.hasOwn(grade2MapArt.assets,file)){return new Response(Buffer.from(grade2MapArt.assets[file as keyof typeof grade2MapArt.assets],'base64'),{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':'image/webp'}});}
 if(Object.hasOwn(grade3MapArt.assets,file)){return new Response(Buffer.from(grade3MapArt.assets[file as keyof typeof grade3MapArt.assets],'base64'),{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':'image/webp'}});}
 if(Object.hasOwn(grade4MapArt.assets,file)){return new Response(Buffer.from(grade4MapArt.assets[file as keyof typeof grade4MapArt.assets],'base64'),{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':'image/webp'}});}
 if(Object.hasOwn(grade5MapArt.assets,file)){return new Response(Buffer.from(grade5MapArt.assets[file as keyof typeof grade5MapArt.assets],'base64'),{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':'image/webp'}});}
 if(Object.hasOwn(mapTwoResources.assets,file)){const bytes=Buffer.from(mapTwoResources.assets[file as keyof typeof mapTwoResources.assets],'base64');if(file.endsWith('.mp3'))after(async () => { await trackAudioBytes(bytes.length); });return new Response(bytes,{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':file.endsWith('.mp3')?'audio/mpeg':'image/webp'}});}
 if(!/^(?:harbour\.webp|islands\.webp|audio\/en-(?:0[1-9]|[12][0-9]|3[0-6])\.mp3)$/.test(file))return new Response('Not found',{status:404,headers:privateHeaders});
 const bytes=Buffer.from(englishResources.assets[file as keyof typeof englishResources.assets],'base64');
 if(file.endsWith('.mp3'))after(async () => { await trackAudioBytes(bytes.length); });
 return new Response(bytes,{headers:{...privateHeaders,'Cache-Control':'private, max-age=604800','Content-Type':file.endsWith('.mp3')?'audio/mpeg':'image/webp'}});
 }catch(error){return new Response('Unavailable',{status:errorStatus(error),headers:privateHeaders})}
}
