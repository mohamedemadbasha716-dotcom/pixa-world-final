import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {identity,privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
export const runtime='nodejs';
export async function GET(request:Request,{params}:{params:Promise<{name:string}>}){try{const {actor}=await identity(request);if(!actor.isAdmin)throw Error('forbidden');const {name}=await params;if(!['map.webp','leo.webp','lesson.webp'].includes(name))throw Error('unknown_lesson');return new Response(await readFile(join(process.cwd(),'artwork-source/identity',name)),{headers:{...privateHeaders,'Content-Type':'image/webp'}})}catch(error){return new Response('Unavailable',{status:errorStatus(error),headers:privateHeaders})}}
