import {identity,privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import {bundledAudio,audioPhrases} from '@/lib/englishAdventure/audio.server';
export async function GET(request:Request){try{try{await identity(request)}catch(e){if(!(e instanceof Error&&e.message==='unauthenticated'))throw e}return Response.json({files:bundledAudio,phrases:audioPhrases},{headers:privateHeaders})}catch(error){return Response.json({error:'unavailable'},{status:errorStatus(error),headers:privateHeaders})}}
