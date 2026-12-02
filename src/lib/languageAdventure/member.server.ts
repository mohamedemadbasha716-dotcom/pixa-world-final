import 'server-only';
import {cookies} from 'next/headers';
import {ownerIdentity} from './owner.server';
import {identity} from '@/lib/englishAdventure/server';
export async function languageIdentity(request:Request){if(process.env.PIXA_ADVENTURE_PERSISTENCE!=='enabled')return ownerIdentity(request);const h=new Headers(request.headers);if(!h.has('authorization')){const token=(await cookies()).get('pixa_language_session')?.value;if(token)h.set('authorization','Bearer '+token)}return identity(new Request(request.url,{headers:h}))}
