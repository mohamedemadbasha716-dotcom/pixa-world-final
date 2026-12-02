import {languageIdentity} from '@/lib/languageAdventure/member.server';
import {privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import deAudio from '@/lib/adultsWorld/audio/de-data.json';

// Adults World German audio. Requires a signed-in Pixa session (owner preview
// or member). The reward chime is ungated; lesson clips are keyed by day and
// gated client-side by the sequential-unlock rules (server gating lands with
// the Adults World progress API).
export async function GET(request:Request,{params}:{params:Promise<{file:string}>}){
 try{
  await languageIdentity(request);
  const name=(await params).file;
  if(!/^de-[a-z0-9-]+\.mp3$/.test(name))return new Response('Not found',{status:404,headers:privateHeaders});
  const clip=(deAudio as Record<string,string>)[name];
  if(!clip)return new Response('Not found',{status:404,headers:privateHeaders});
  return new Response(Buffer.from(clip,'base64'),{headers:{...privateHeaders,'Content-Type':'audio/mpeg'}});
 }catch(error){
  return new Response('Unavailable',{status:errorStatus(error),headers:privateHeaders});
 }
}
