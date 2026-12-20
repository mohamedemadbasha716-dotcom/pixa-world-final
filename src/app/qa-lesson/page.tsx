import {notFound} from 'next/navigation';
import {cookies} from 'next/headers';
import PracticeLesson from '../english-identity/PracticeLesson';
import Numbers from '../english-identity/Numbers';
import Lesson from '../english-identity/Lesson';

/**
 * QA only: open a lesson that is locked behind progress, so a change to it can be
 * looked at instead of guessed at.
 *
 * This page does not exist for a real user. It is a 404 unless the deployment
 * sets PIXA_QA_UNLOCK=1, and even then it needs the matching token in the query
 * string, so it cannot be reached by guessing a URL. It renders the lesson with
 * practice mode on, which saves nothing.
 */
export const dynamic = 'force-dynamic';

export default async function QaLessonPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 const flag=process.env.PIXA_QA_UNLOCK;
 const secret=process.env.PIXA_QA_UNLOCK_TOKEN;
 if(flag!=='1'||!secret)notFound();
 // The unlock route sets this cookie; the query token is accepted too so the
 // first hop can carry it.
 const jar=await cookies();
 const cookieOk=jar.get('pixa-qa')?.value===secret;
 const token=typeof params.token==='string'?params.token:'';
 if(!cookieOk&&token!==secret)notFound();
 const lessonId=typeof params.lesson==='string'?params.lesson:'family';
 const map=Number(typeof params.map==='string'?params.map:'1')||1;
 const name=LESSON_NAMES[lessonId]||lessonId;
 const noop=async()=>{};
 if(lessonId==='hello')return <Lesson guest onExit={noop} onCharacter={noop}/>;
 if(lessonId==='numbers')return <Numbers onExit={noop} onCharacter={noop}/>;
 return <PracticeLesson map={map} lesson={{id:lessonId,name}} onExit={noop} onCharacter={noop}/>;
}

const LESSON_NAMES:Record<string,string>={family:'درس الأسرة',colours:'درس الألوان',body:'درس أجزاء الجسم',hello:'درس الحروف',numbers:'درس الأرقام'};
