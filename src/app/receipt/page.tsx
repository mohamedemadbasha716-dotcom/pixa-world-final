'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ReceiptCard from '@/components/ReceiptCard';
import { loadReceipts, currentReceipt, markSeen, ReceiptRow } from '@/lib/receipt';

export default function ReceiptPage() {
  const [rows, setRows] = useState<ReceiptRow[] | null | undefined>(undefined);
  useEffect(() => { void loadReceipts().then(r => { setRows(r); }); }, []);
  const cur = rows ? currentReceipt(rows) : null;
  const past = (rows || []).filter(r => r.id !== cur?.id);
  return (
    <main dir="rtl" className="min-h-screen bg-[#1a1034] text-white p-8">
      <section className="max-w-xl mx-auto space-y-6">
        <h1 className="text-3xl font-black">إيصال الاشتراك</h1>
        {rows === undefined && <p>بنحمّل إيصالك...</p>}
        {rows === null && <p className="leading-8">سجّل دخولك بحسابك عشان تشوف إيصالك. <Link className="underline" href="/login">دخول</Link></p>}
        {rows && !cur && <p className="leading-8">مفيش اشتراك فعّال على حسابك دلوقتي. <Link className="underline" href="/plans">شوف الباقات</Link></p>}
        {cur && <ReceiptCard row={cur} />}
        {past.length > 0 && <><h2 className="text-xl font-black pt-4">اشتراكات سابقة</h2>{past.map(r => <ReceiptCard key={r.id} row={r} />)}</>}
        <Link className="block underline text-center" href="/parents">رجوع لصفحة أولياء الأمور</Link>
      </section>
    </main>
  );
}
