'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { isUserSubscribed } from '@/lib/subscription';

// The library told paying parents "you can try the first lesson free", which reads as if
// their subscription were not active. Members now see what they actually have.
export default function BooksNote() {
  const [paid, setPaid] = useState<boolean | null>(null);
  useEffect(() => { let on = true; isUserSubscribed().then(v => { if (on) setPaid(v); }).catch(() => on && setPaid(false)); return () => { on = false; }; }, []);
  const pill = { display: 'inline-block', margin: '0 0 14px', padding: '10px 18px', borderRadius: 999, fontWeight: 700, fontSize: 18 } as const;
  if (paid === null) return <p style={{ ...pill, visibility: 'hidden' }}>.</p>;
  if (paid) return <>
    <p style={{ ...pill, background: '#facc151f', border: '1px solid #facc1588', color: '#fff6d6' }}>⭐ اشتراكك شغال: كل اللغات مفتوحة</p>
    <p style={{ margin: '0 0 6px', color: '#cbb8ea', fontSize: 15 }}>الدروس بتتفتح بالترتيب، وكل طفل بيكمّل من مكان ما وقف. <Link href="/parents" style={{ color: '#e7cbff' }}>شوف تقدم أطفالك ←</Link></p>
  </>;
  return <>
    <p style={{ ...pill, background: '#22c55e1f', border: '1px solid #22c55e88', color: '#dcffe8' }}>تقدر تجرب أول درس مجانا في أي لغة</p>
    <p style={{ margin: '0 0 6px', color: '#cbb8ea', fontSize: 15 }}>أول درس في كل لغة مفتوح من غير اشتراك. باقي الدروس بتفتح بالاشتراك وبالترتيب.</p>
  </>;
}
