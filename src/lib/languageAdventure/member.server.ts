import 'server-only';
import {cookies} from 'next/headers';
import {ownerIdentity} from './owner.server';
import {identity} from '@/lib/englishAdventure/server';
export async function languageIdentity(request:Request,guest=false){
 if(process.env.PIXA_ADVENTURE_PERSISTENCE!=='enabled')return ownerIdentity(request);
 // Resolve the caller from the same token the lesson engine uses. The catalogue
 // and the app must never disagree about who is reading or what is unlocked, so
 // try the request's own bearer, then the engine session, then the older
 // language cookie, and take the first token that actually validates.
 const jar=await cookies();
 const candidates:string[]=[];
 const bearer=request.headers.get('authorization');
 if(bearer)candidates.push(bearer);
 for(const name of ['pixa_adventure_session','pixa_language_session']){const value=jar.get(name)?.value;if(value)candidates.push('Bearer '+value)}
 let lastError:unknown=null;
 for(const value of candidates){const h=new Headers(request.headers);h.set('authorization',value);
  try{return await identity(new Request(request.url,{headers:h}),guest)}catch(error){lastError=error}}
 throw lastError instanceof Error?lastError:new Error('unauthenticated')}
