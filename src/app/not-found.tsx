import Link from 'next/link';

export default function NotFound() {
  return (
    <main dir="rtl" style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', background: '#1a1034', color: '#fff', padding: 24, textAlign: 'center' }}>
      <section style={{ maxWidth: 440 }}>
        <p style={{ fontSize: 48, margin: 0 }} aria-hidden="true">🧭</p>
        <h1 style={{ fontSize: 28, fontWeight: 900, margin: '8px 0' }}>الصفحة دي مش موجودة</h1>
        <p style={{ lineHeight: 1.9, margin: '8px 0 20px' }}>اللينك ممكن يكون اتغير أو اتكتب غلط. الدروس بتتفتح من خريطة اللغة.</p>
        <p style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/language-adventure" style={{ background: '#a855f7', borderRadius: 14, padding: '12px 20px', minHeight: 44, fontWeight: 800 }}>خريطة اللغات</Link>
          <Link href="/" style={{ border: '1px solid #c9a7ff', borderRadius: 14, padding: '12px 20px', minHeight: 44 }}>الرئيسية</Link>
        </p>
      </section>
    </main>
  );
}
