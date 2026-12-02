import LessonRouteGate from '@/components/LessonRouteGate';

export default function LessonGroupLayout({ children }: { children: React.ReactNode }) {
  return <LessonRouteGate>{children}</LessonRouteGate>;
}
