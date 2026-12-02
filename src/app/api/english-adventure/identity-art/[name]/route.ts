import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {identity,privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
export const runtime='nodejs';
export async function GET(request:Request,{params}:{params:Promise<{name:string}>}){try{const {actor}=await identity(request);const {name}=await params;if(!['map.webp','leo.webp','leo-logo.webp','lesson.webp','numbers-room.webp'].includes(name)&&!/^setting-(family|art|stage|cafe|town|tailor|observatory|planner|festival|sanctuary)\.webp$/.test(name)&&!/^map-[1-5]-portrait\.webp$/.test(name)&&!/^map-[2-5]\.webp$/.test(name)&&!/^number-(10|[1-9])\.webp$/.test(name))throw Error('unknown_lesson');return new Response(await readFile(join(process.cwd(),'artwork-source/identity',name)),{headers:{...privateHeaders,'Content-Type':'image/webp'}})}catch(error){return new Response('Unavailable',{status:errorStatus(error),headers:privateHeaders})}}
