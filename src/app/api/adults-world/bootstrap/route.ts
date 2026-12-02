import {NextResponse} from 'next/server';
import {languageIdentity} from '@/lib/languageAdventure/member.server';
import {privateHeaders,errorStatus,safeMutation} from '@/lib/englishAdventure/server';

// Mirrors the language-adventure bootstrap: the Supabase bearer becomes an
// HttpOnly session cookie scoped to the Adults World API paths.
export async function POST(request:Request){try{safeMutation(request);const {token,actor}=await languageIdentity(request);const response=NextResponse.json({owner:actor.isAdmin},{headers:privateHeaders});response.cookies.set('pixa_language_session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/api/adults-world',maxAge:3600});return response;}catch(error){return NextResponse.json({error:'owner_preview_unavailable'},{status:errorStatus(error),headers:privateHeaders});}}
export async function DELETE(request:Request){try{safeMutation(request);const response=NextResponse.json({ok:true},{headers:privateHeaders});response.cookies.set('pixa_language_session','',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/api/adults-world',maxAge:0});return response;}catch{return NextResponse.json({error:'forbidden'},{status:403,headers:privateHeaders});}}
