import {identity,privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import {allLessons} from '@/lib/englishAdventure/curriculum.server';
import {mapTwoCurriculum} from '@/lib/englishAdventure/mapTwo.server';
import {advancedMaps} from '@/lib/englishAdventure/advanced.server';
export async function GET(request:Request){try{try{await identity(request)}catch(e){if(!(e instanceof Error&&e.message==='unauthenticated'))throw e}// A hidden lesson is reachable by id but is not a station on the map.
 const maps=[{name:'جزيرة البدايات',lessons:allLessons.filter((l:any)=>!l.hidden)},mapTwoCurriculum,advancedMaps['3'],advancedMaps['4'],advancedMaps['5']];return Response.json(maps.map((m,i)=>({number:i+1,name:m.name,lessons:m.lessons.map(l=>({id:l.id,name:l.id==='hello'?'ميناء الحروف':l.id==='numbers'?'حديقة الأعداد':l.name}))})),{headers:privateHeaders})}catch(error){return new Response('Unavailable',{status:errorStatus(error),headers:privateHeaders})}}
