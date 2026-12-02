import {identity,privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import {bundledAudio,audioPhrases} from '@/lib/englishAdventure/audio.server';
export async function GET(request:Request){try{const {actor}=await identity(request);if(!actor.isAdmin)throw Error('forbidden');return Response.json({files:bundledAudio,phrases:audioPhrases},{headers:privateHeaders})}catch(error){return Response.json({error:'unavailable'},{status:errorStatus(error),headers:privateHeaders})}}
