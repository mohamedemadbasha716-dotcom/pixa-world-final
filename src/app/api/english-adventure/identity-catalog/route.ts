import {identity,privateHeaders,errorStatus} from '@/lib/englishAdventure/server';
import {allLessons} from '@/lib/englishAdventure/curriculum.server';
import {RETIRED_LESSONS} from '@/lib/englishAdventure/member.server';
import {mapTwoCurriculum} from '@/lib/englishAdventure/mapTwo.server';
import {advancedMaps} from '@/lib/englishAdventure/advanced.server';
export async function GET(request:Request){try{try{await identity(request)}catch(e){if(!(e instanceof Error&&e.message==='unauthenticated'))throw e}// A hidden lesson is reachable by id but is not a station on the map.
 /* RETIRED MAPS 2-5: the five-unit drafts are not the ministry's books and are out of what a visitor
    can reach. Only the ministry-matched map is offered; the draft curriculum and art stay in the repo. */
 const maps=[{name:'جزيرة البدايات',lessons:allLessons.filter((l:any)=>!l.hidden&&!RETIRED_LESSONS.has(l.id))}];void mapTwoCurriculum;void advancedMaps;return Response.json(maps.map((m,i)=>({number:i+1,name:m.name,lessons:m.lessons.map(l=>({id:l.id,name:l.id==='hello'?'ميناء الحروف':l.id==='numbers'?'حديقة الأعداد':l.name}))})),{headers:privateHeaders})}catch(error){return new Response('Unavailable',{status:errorStatus(error),headers:privateHeaders})}}
