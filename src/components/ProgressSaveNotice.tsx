'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
type Failure = { retry: () => Promise<unknown>; isCurrent: () => boolean };
export default function ProgressSaveNotice() {
  const pathname = usePathname();
  const [failure, setFailure] = useState<Failure | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const listener = (event: Event) => { const d = (event as CustomEvent).detail; if (d.ok) setFailure(null); else setFailure({ retry: d.retry, isCurrent: d.isCurrent }); };
    window.addEventListener('pixa-progress-save', listener);
    const timer = setInterval(() => setFailure(f => f && !f.isCurrent() ? null : f), 250);
    return () => { window.removeEventListener('pixa-progress-save', listener); clearInterval(timer); };
  }, []);
  if (!failure || !failure.isCurrent()) return null;
  return <section role="alert" dir="rtl" style={{ position: 'fixed', top: pathname.startsWith('/english-') ? 72 : 116, left: 12, right: 12, zIndex: 10000, maxWidth: 560, margin: 'auto', background: '#fff3cd', color: '#332600', border: '2px solid #d39400', borderRadius: 12, padding: 12, textAlign: 'center' }}>
    <p>تقدمك الأخير لم يُحفظ. لا تغلق الدرس قبل إعادة المحاولة.</p>
    <button disabled={busy} onClick={async () => { if (!failure.isCurrent()) { setFailure(null); return; } setBusy(true); try { await failure.retry(); } finally { setBusy(false); } }} style={{ padding: '6px 16px', border: '1px solid #785600', borderRadius: 8 }}>{busy ? 'جارٍ الحفظ…' : 'إعادة محاولة الحفظ'}</button>
  </section>;
}
