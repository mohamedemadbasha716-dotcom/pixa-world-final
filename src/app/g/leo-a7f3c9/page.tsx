'use client';
// Unlisted preview for the lesson guide trial: the real letters lesson, no gate,
// no persistence. Owner-facing only; not linked from anywhere.
import Letters from '@/app/english-identity/Lesson';

export default function GuidePreviewPage() {
  return <Letters member={false} guest onExit={() => {}} onCharacter={() => {}} />;
}
