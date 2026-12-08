'use client';
import LockedNote from './LockedNote';
import { ProgressSaveContext } from './ProgressSaveScope';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { lessonIdForRoute } from '@/lib/lessonRouteMap';
import { canAccessLesson } from '@/lib/subscription';
import { isLessonGroupRoute } from '@/lib/lessonRouteGroups';
import { EGYPT_PLANS } from '@/lib/billing/egyptPlans.mjs';

type State = 'checking' | 'denied' | 'unmapped' | 'error';
// الإذن مربوط بالحساب والدرس وجيل الطلب الذي صدر فيه، حتى لا يُعاد استخدام
// نتيجة سماح قديمة بعد تبديل الحساب أو تغيّر المسار.
type Allow = { userKey: string; lessonId: string; gen: number };

// بوابة مسارات الدروس: تمنع عرض صفحات الدروس المقفلة على المسارات المباشرة.
// الدرس غير الموجود في الخريطة داخل مجموعات الدروس يُمنع دائماً (fail-closed).
// الزائر غير المسجّل يمرّ عبر canAccessLesson نفسها حتى يبقى الدرس المجاني الأول متاحاً.
export default function LessonRouteGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<State>('checking');
  const [allow, setAllow] = useState<Allow | null>(null);
  const [userKey, setUserKey] = useState<string | null>(null);
  const genRef = useRef(0);
  const actorRef = useRef<string | null>(null);
  const checkRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    let alive = true;

    const clear = (s: State) => {
      if (alive) { setAllow(null); setState(s); }
    };

    const check = async (gen: number) => {
      try {
        const lessonId = lessonIdForRoute(pathname);
        if (!lessonId) {
          clear(isLessonGroupRoute(pathname) ? 'denied' : 'unmapped');
          return;
        }
        const { data: { user } } = await supabase.auth.getUser();
        if (!alive || gen !== genRef.current) return;
        const key = user && !user.is_anonymous && user.email_confirmed_at ? user.id : 'guest';
        actorRef.current = key;
        setUserKey(key);
        // canAccessLesson نفسها تسمح بالدرس المجاني الأول دون حساب، وتقفل الباقي
        const access = await canAccessLesson(lessonId);
        // لا يُقبل الإذن إلا إذا كان ما زال أحدث طلب ونفس الجيل (لم يتبدل حساب ولا مسار)
        if (!alive || gen !== genRef.current) return;
        if (access.canAccess) {
          setAllow({ userKey: key, lessonId, gen });
        } else {
          clear('denied');
        }
      } catch {
        // فشل الفحص نفسه: لا فتح أبداً، ولا يمسح رفضُ طلب قديم سماحاً أحدث
        if (!alive || gen !== genRef.current) return;
        clear('error');
      }
    };

    // أي تغيير في المسار أو في حالة الدخول يبدأ جيلاً جديداً ويلغي كل إذن سابق
    const restart = () => {
      setAllow(null);
      setUserKey(null);
      setState('checking');
      check(++genRef.current);
    };
    checkRef.current = restart;
    restart();

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      const next = session?.user && !session.user.is_anonymous && session.user.email_confirmed_at ? session.user.id : 'guest';
      if (event === 'INITIAL_SESSION') return;
      if (event === 'SIGNED_OUT' || next !== actorRef.current) restart();
    });
    return () => { alive = false; ++genRef.current; sub.subscription.unsubscribe(); };
  }, [pathname]);

  const lessonId = lessonIdForRoute(pathname);
  const showChildren =
    state === 'unmapped' ||
    (allow !== null &&
      allow.gen === genRef.current &&
      allow.lessonId === lessonId &&
      allow.userKey === userKey);

  if (!showChildren) {
    return (
      <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#1a1a2e', color: '#fff', fontFamily: 'sans-serif' }}>
        {state === 'denied'
          ? <div style={{ textAlign: 'center', maxWidth: 460 }}>
              <h1>هذا الدرس مقفل</h1>
              <LockedNote tone="gate"/>
              <p style={{ margin: '12px 0' }}>{Object.values(EGYPT_PLANS).map(p => `${p.label}: ${p.amountMinor / 100} جنيه`).join(' · ')}</p>
              <p><a style={{ color: '#c4b5fd', textDecoration: 'underline' }} href="/plans">الأسعار والباقات</a> · <a style={{ color: '#c4b5fd', textDecoration: 'underline' }} href="/checkout">خطوات الدفع بالتحويل</a></p>
            </div>
          : state === 'error'
            ? <div style={{ textAlign: 'center' }}><h1>تعذّر التحقق</h1><p>حدث خطأ أثناء التحقق من الصلاحية.</p><button onClick={() => { setAllow(null); setUserKey(null); setState('checking'); checkRef.current?.(); }}>إعادة المحاولة</button></div>
            : <p>جارٍ التحقق…</p>}
      </main>
    );
  }
  const generation = genRef.current;
  const actorId = userKey === 'guest' ? null : userKey;
  return <ProgressSaveContext.Provider key={`${generation}:${userKey}:${pathname}`} value={{ actorId, isCurrent: () => generation === genRef.current && allow?.gen === generation }}>{children}</ProgressSaveContext.Provider>;
}
