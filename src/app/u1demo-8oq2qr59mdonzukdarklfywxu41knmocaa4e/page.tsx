'use client';
import {useEffect, useState} from 'react';
import PracticeLesson from '@/app/english-identity/PracticeLesson';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * The real practice page, mounted on one lesson, served to anyone with this path
 * with no account and no token. It exists so the owner can open lesson 1 of
 * unit 1 on his phone. No map, no account screen, no link back into the app.
 */
const DEMO_LESSON = {id: 'u1l1', name: 'درس ١: المدرسة'};
const FRAME = '/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play';

export default function Unit1Demo() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    fetch(FRAME.replace('/play', '/unlock'), {cache: 'no-store'})
      .then(() => setReady(true))
      .catch(() => setReady(true));
  }, []);
  if (!ready) return <main style={{position: 'fixed', inset: 0, background: '#020617'}} />;
  return (
    <PracticeLesson
      map={1}
      lesson={DEMO_LESSON}
      member={false}
      frameBase={FRAME}
      onExit={() => {}}
      onCharacter={() => {}}
    />
  );
}
