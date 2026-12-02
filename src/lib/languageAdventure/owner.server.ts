import 'server-only';
import {cookies} from 'next/headers';
import {identity} from '@/lib/englishAdventure/server';
export async function ownerIdentity(request:Request){
 const headers=new Headers(request.headers);
 if(!headers.has('authorization')){const token=(await cookies()).get('pixa_language_session')?.value;if(token)headers.set('authorization','Bearer '+token);}
 const result=await identity(new Request(request.url,{headers}));
 if(!result.actor.isAdmin)throw new Error('forbidden');
 return result;
}
