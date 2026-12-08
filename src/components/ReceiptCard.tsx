'use client';
import { activeSubscription } from '@/lib/accountAccess';
import { ReceiptRow, SHOW_RECEIPT_AMOUNT, planLabel, recordedAmount, fmtDate, hasExtraTime } from '@/lib/receipt';

export default function ReceiptCard({ row }: { row: ReceiptRow }) {
  const active = activeSubscription(row);
  const expired = !!row.expires_at && Date.parse(row.expires_at) <= Date.now();
  const amt = SHOW_RECEIPT_AMOUNT ? recordedAmount(row) : null;
  return (
    <section data-receipt={row.id} className="rounded-3xl border border-purple-300/40 bg-white/5 p-6 space-y-3 leading-8" dir="rtl">
      <h2 className="text-xl font-black">إيصال الاشتراك</h2>
      <p><b>الباقة:</b> {planLabel(row.plan_type)}</p>
      {amt && <p><b>المبلغ:</b> {amt.amount} {amt.currency}</p>}
      <p><b>تاريخ التفعيل:</b> {fmtDate(row.started_at)}</p>
      {row.expires_at && active && <p><b>الاشتراك ساري حتى:</b> {fmtDate(row.expires_at)}</p>}
      {row.expires_at && !active && expired && <p><b>الاشتراك انتهى في:</b> {fmtDate(row.expires_at)}</p>}
      {!active && !expired && <p><b>الحالة:</b> الاشتراك ده مش فعّال دلوقتي.</p>}
      {hasExtraTime(row) && <p className="text-sm text-purple-200/90">المدة أطول من الباقة لأنها تشمل وقتًا إضافيًا من اشتراك سابق أو من مكافأة دعوة.</p>}
      <p className="text-sm text-purple-200/90">الاشتراك مش بيتجدد تلقائيًا، وبيوقف لوحده في نهاية المدة. مفيش خصم تلقائي.</p>
    </section>
  );
}
