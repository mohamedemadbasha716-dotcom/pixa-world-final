import {identity,privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import {allLessons} from '@/lib/englishAdventure/curriculum.server';
import {mapTwoCurriculum} from '@/lib/englishAdventure/mapTwo.server';
import {advancedMaps} from '@/lib/englishAdventure/advanced.server';
export async function GET(request:Request){try{const {actor}=await identity(request);if(!actor.isAdmin)throw Error('forbidden');const maps=[{name:'جزيرة البدايات',lessons:allLessons},mapTwoCurriculum,advancedMaps['3'],advancedMaps['4'],advancedMaps['5']];return Response.json(maps.map((m,i)=>({number:i+1,name:m.name,lessons:m.lessons.map(l=>({id:l.id,name:l.id==='hello'?'ميناء الحروف':l.id==='numbers'?'حديقة الأعداد':l.name}))})),{headers:privateHeaders})}catch(error){return new Response('Unavailable',{status:errorStatus(error),headers:privateHeaders})}}
