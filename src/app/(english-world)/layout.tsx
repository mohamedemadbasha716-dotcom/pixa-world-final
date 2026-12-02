import LessonRouteGate from '@/components/LessonRouteGate';

// يلف صفحتَي الإنجليزي القديم الفعليتين (phonics وnumbers) ببوابة الدروس؛ خريطة
// /english-character-and-map غير مدرجة في lessonRouteMap فتمر (unmapped) كما هي.
export default function EnglishWorldLayout({ children }: { children: React.ReactNode }) {
  return <LessonRouteGate>{children}</LessonRouteGate>;
}
