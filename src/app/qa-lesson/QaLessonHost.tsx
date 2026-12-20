'use client';
import PracticeLesson from '../english-identity/PracticeLesson';
import Numbers from '../english-identity/Numbers';
import Lesson from '../english-identity/Lesson';

/** Client half of the QA route: the lesson components need real callbacks. */
export default function QaLessonHost({lessonId, map, name}:{lessonId:string;map:number;name:string}) {
  const noop = () => {};
  if (lessonId === 'hello') return <Lesson guest onExit={noop} onCharacter={noop} />;
  if (lessonId === 'numbers') return <Numbers onExit={noop} onCharacter={noop} />;
  return <PracticeLesson map={map} lesson={{id: lessonId, name}} onExit={noop} onCharacter={noop} />;
}
