'use client';
import { useEffect, useState } from 'react';
import { loadReceipts, currentReceipt, fmtDate } from '@/lib/receipt';
import { EGYPT_PLANS } from '@/lib/billing/egyptPlans.mjs';

const cta = (label: string) => <a href="/plans?from=locked" className="mt-3 inline-block rounded-2xl bg-gradient-to-r from-[#FF4D6D] to-[#F72585] text-white font-black px-5 py-3 no-underline">{label}</a>;

type Kind = 'loading' | 'never' | 'lapsed' | 'active';

/** Tells the three locked-lesson cases apart: never subscribed, subscription ended, subscribed but this lesson waits for the one before it. */
export default function LockedNote({ tone = 'plain', showCta = true }: { tone?: 'plain' | 'gate'; showCta?: boolean }) {
  const [kind, setKind] = useState<Kind>('loading');
  const [ended, setEnded] = useState('');
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const rows = await loadReceipts();
        if (!alive) return;
        if (!rows || rows.length === 0) { setKind('never'); return; }
        if (currentReceipt(rows)) { setKind('active'); return; }
        const last = rows.map(r => r.expires_at).filter(Boolean).sort().pop() || '';
        setEnded(last ? fmtDate(last) : '');
        setKind('lapsed');
      } catch { if (alive) setKind('never'); }
    })();
    return () => { alive = false; };
  }, []);
  if (kind === 'loading') return <p className="leading-8">&nbsp;</p>;
  if (kind === 'lapsed') return <div><p className="leading-8">اشتراكك خلص{ended ? ' في ' + ended : ''}. الدروس اللي خلّصتها قبل كده متسجّلة على حسابك. جدّد الاشتراك عشان تكمل من حيث وقفت.</p>{showCta && cta('جدّد الاشتراك')}</div>;
  if (kind === 'active') return <p className="leading-8">اشتراكك شغّال. الدرس ده لسه مقفول لأنه بيتفتح بعد ما تخلّص الدرس اللي قبله، كمّل اللي قبله الأول.</p>;
  return <div><p className="leading-8">{tone === 'gate' ? 'الدرس الأول مجاني في كل لغة. ' : 'خلّصت أول درس مجاني في اللغة دي 🎉 '}باقي الدروس بتتفتح بالاشتراك، وكل درس بعد اللي قبله.</p>{showCta && cta('افتح كل الدروس بـ ' + EGYPT_PLANS.monthly.amountMinor / 100 + ' جنيه في الشهر')}</div>;
}
