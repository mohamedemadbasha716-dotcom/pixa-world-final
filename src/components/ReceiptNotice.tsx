'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { loadReceipts, currentReceipt, seenIds, markSeen, planLabel } from '@/lib/receipt';

/* A stage that is asking a question. The activation notice never covers an exercise. */
const EXERCISE = '[data-stage-content],[data-word-phase],[data-number-stage],[data-ask-card],[data-typed-answer]';

/* The activation notice: shown once per browser, for a row that was activated in the last week
   and that this browser has not seen yet. Never on a lesson screen, never on the sign-in pages
   (a failed sign-in must not raise it), never for an old row. */
/* The activation notice belongs on the subscription page and nowhere else. */
const SHOW_ON = ['/receipt'];
const WEEK = 7 * 86400000;

export default function ReceiptNotice() {
  const [row, setRow] = useState<{ id: string; plan_type: string } | null>(null);
  const shown = useRef<string | null>(null);
  useEffect(() => {
    let alive = true;
    const check = async () => {
      try {
        if (!SHOW_ON.some((p) => location.pathname === p)) { if (alive) setRow(null); return; }
        if (document.querySelector(EXERCISE)) { if (alive) setRow(null); return; }
        let rows = await loadReceipts();
        if (!rows) {
          // On a fresh page load the session can still be restoring; give it one short retry.
          await new Promise((r) => setTimeout(r, 1500));
          if (!alive) return;
          rows = await loadReceipts();
        }
        if (!alive || !rows) return;
        const cur = currentReceipt(rows);
        if (!cur) { setRow(null); return; }
        const activated = Date.parse(cur.started_at || cur.created_at || '');
        const isNew = Number.isFinite(activated) && Date.now() - activated < WEEK && activated <= Date.now() + 300000;
        if (!isNew || (seenIds().includes(cur.id) && shown.current !== cur.id)) { setRow(null); return; }
        // Marked seen the moment it is shown, so it is exactly once per browser per activation.
        markSeen(cur.id);
        shown.current = cur.id;
        setRow({ id: cur.id, plan_type: cur.plan_type });
      } catch {
        if (alive) setRow(null);
      }
    };
    void check();
    const onFocus = () => { if (document.visibilityState === 'visible') void check(); };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    const timer = window.setInterval(onFocus, 60000);
    const { data } = supabase.auth.onAuthStateChange((event) => { if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED') setTimeout(() => void check(), 0); });
    return () => { alive = false; window.removeEventListener('focus', onFocus); document.removeEventListener('visibilitychange', onFocus); window.clearInterval(timer); data.subscription.unsubscribe(); };
  }, []);
  if (!row) return null;
  return (
    <div role="status" data-receipt-notice={row.id} dir="rtl" style={{ position: 'fixed', left: 12, right: 12, bottom: 12, zIndex: 9999, maxWidth: 420, margin: '0 auto', background: '#2a1a55', color: '#fff', border: '2px solid #c9a7ff', borderRadius: 18, padding: '14px 16px', boxShadow: '0 10px 30px #0008', lineHeight: 1.7 }}>
      <b>اشتراكك اتفعّل</b>
      <p style={{ margin: '2px 0 10px', fontSize: 14 }}>باقة {planLabel(row.plan_type)}. إيصالك جاهز وتقدر تفتحه في أي وقت من صفحة أولياء الأمور.</p>
      <div style={{ display: 'flex', gap: 10 }}>
        <Link href="/receipt" onClick={() => { markSeen(row.id); shown.current = null; setRow(null); }} style={{ background: '#a855f7', borderRadius: 12, padding: '8px 16px', fontWeight: 800 }}>عرض الإيصال</Link>
        <button onClick={() => { markSeen(row.id); shown.current = null; setRow(null); }} style={{ border: '1px solid #c9a7ff', borderRadius: 12, padding: '8px 16px' }}>إغلاق</button>
      </div>
    </div>
  );
}
