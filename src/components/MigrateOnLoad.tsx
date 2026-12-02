'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { isLessonGroupRoute } from '@/lib/lessonRouteGroups';
import { migrateLegacySession } from '@/lib/legacySessionMigration';

// يُركَّب مرة في الـ layout: يرحّل الجلسة القديمة عند أول فتح. عند الفشل تظهر رسالة
// ظاهرة مع إعادة المحاولة وتسجيل الدخول؛ الجلسة القديمة لا تُمسح.
export default function MigrateOnLoad() {
  const [failed, setFailed] = useState<'' | 'failed' | 'manual'>('');
  const pathname = usePathname() || '/';
  const [dismissed, setDismissed] = useState(false);
  const run = () => { setFailed(''); void migrateLegacySession().then(r => { if (r === 'failed' || r === 'manual') setFailed(r); }); };
  useEffect(run, []);
  // لا يظهر على صفحة الترحيل نفسها (لها رسالتها) ولا فوق صفحات الدروس والإنجليزي (HUD/تنقل)
  const hidden = pathname.startsWith('/session-migrate') || isLessonGroupRoute(pathname) || pathname.startsWith('/english-');
  if (!failed || dismissed || hidden) return null;
  return (
    <div dir="rtl" role="alert" style={{ position: 'fixed', top: 8, left: 12, right: 12, zIndex: 9999, background: '#fff3cd', color: '#4a3b00', padding: 12, borderRadius: 12, textAlign: 'center' }}>
      {failed === 'manual' ? 'متصفحك مش بيدعم استرجاع الجلسة تلقائيًا. بياناتك محفوظة.' : 'تعذّر استرجاع جلستك السابقة.'}{' '}
      {failed === 'failed' && <><button onClick={run} style={{ textDecoration: 'underline' }}>إعادة المحاولة</button>{' | '}</>}
      <a href="/login" style={{ textDecoration: 'underline' }}>سجّل الدخول من جديد</a>{' | '}<button onClick={() => setDismissed(true)} aria-label="إغلاق">✕</button>
    </div>
  );
}
