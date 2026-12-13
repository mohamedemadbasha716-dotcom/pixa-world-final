import {after} from 'next/server';
import {languageIdentity} from '@/lib/languageAdventure/member.server';
import {trackAudioBytes} from '@/lib/usageTracking';
import {privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import deAudio from '@/lib/adultsWorld/audio/de-data.json';

// Adults World German audio. Requires a signed-in Pixa session (owner preview
// or member). The reward chime is ungated; lesson clips are keyed by day and
// gated client-side by the sequential-unlock rules (server gating lands with
// the Adults World progress API).
export async function GET(request:Request,{params}:{params:Promise<{file:string}>}){
 try{
  const name=(await params).file;
  // Visitors without a Pixa session get the free trial only: day-1 clips and
  // the reward/error sfx. Signed-in members get everything (owner preview
  // keeps full access). Matches the gating spec: lesson 1 is open to all.
  try{await languageIdentity(request)}catch{
   if(!name.startsWith('de-d1-')&&!name.startsWith('de-sfx-'))return new Response('Locked',{status:401,headers:privateHeaders});
  }
  if(!/^de-[a-z0-9-]+\.mp3$/.test(name))return new Response('Not found',{status:404,headers:privateHeaders});
  const clip=(deAudio as Record<string,string>)[name];
  if(!clip)return new Response('Not found',{status:404,headers:privateHeaders});
  const bytes=Buffer.from(clip,'base64');
  after(async () => { await trackAudioBytes(bytes.length); });
  return new Response(bytes,{headers:{...privateHeaders,'Content-Type':'audio/mpeg'}});
 }catch(error){
  return new Response('Unavailable',{status:errorStatus(error),headers:privateHeaders});
 }
}
