'use client';
import { useEffect, useState } from 'react';
import { migrateLegacySession } from '@/lib/legacySessionMigration';

// وجهة وحيدة للـ middleware حين لا توجد جلسة كوكيز لمسار مقفول. ينجح: يعود مرة واحدة
// (?migrated=1) فلا حلقات. يفشل: رسالة ظاهرة مع إعادة المحاولة وتسجيل الدخول، بلا تحويل صامت.
export default function SessionMigrate() {
  const [failed, setFailed] = useState<'' | 'failed' | 'manual'>('');
  const go = async () => {
    setFailed('');
    const raw = new URLSearchParams(location.search).get('next') || '/';
    const next = /^\/[a-z0-9-]+$/i.test(raw) ? raw : '/';
    const r = await migrateLegacySession();
    if (r === 'failed' || r === 'manual') { setFailed(r); return; }
    location.replace(`${next}?migrated=1`);
  };
  useEffect(() => { void go(); }, []);
  return (
    <main dir="rtl" style={{ padding: 32, textAlign: 'center' }}>
      {failed
        ? <><p>{failed === 'manual' ? 'متصفحك مش بيدعم استرجاع الجلسة تلقائيًا. بياناتك محفوظة.' : 'تعذّر استرجاع جلستك السابقة.'}</p>{failed === 'failed' && <><button onClick={go}>إعادة المحاولة</button>{' | '}</>}<a href="/login">سجّل الدخول من جديد</a></>
        : <p>جارٍ التحقق من حسابك...</p>}
    </main>
  );
}
