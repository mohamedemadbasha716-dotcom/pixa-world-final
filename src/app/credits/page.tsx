import Link from 'next/link';
import type { Metadata } from 'next';
import { allTracks } from '@/lib/audio/musicMap';

export const metadata: Metadata = {
  title: 'مصادر الصوت والتراخيص · Pixa World',
  description: 'مصادر موسيقى الدروس والمؤثرات الصوتية وتراخيص استخدامها.',
};

const VARIANT_LABEL: Record<string, string> = {
  calm: 'درس هادي',
  bright: 'درس حركي',
};

export default function CreditsPage() {
  const tracks = allTracks();
  return (
    <main
      dir="rtl"
      style={{
        maxWidth: 880,
        margin: '0 auto',
        padding: '28px 18px 80px',
        color: '#fff',
        fontFamily: 'inherit',
        lineHeight: 1.9,
      }}
    >
      <Link href="/" style={{ color: '#f5a623' }}>
        ← الرئيسية
      </Link>
      <h1 style={{ fontSize: 26, fontWeight: 900, margin: '14px 0 6px' }}>
        مصادر الصوت والتراخيص
      </h1>
      <p style={{ opacity: 0.8, marginTop: 0 }}>
        كل موسيقى الدروس مقطوعات من Kevin MacLeod على incompetech.com، منشورة تحت
        رخصة Creative Commons Attribution 4.0 — الاستخدام التجاري مسموح مع ذكر
        المصدر، وذكر المصدر هو ما في هذه الصفحة.
      </p>

      <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 28 }}>موسيقى الدروس</h2>
      <p style={{ opacity: 0.75, fontSize: 14, marginTop: 0 }}>
        المقاطع الأصلية قُصّت إلى نحو ٧٣ ثانية، ووُحّد مستوى صوتها، ودُمجت أطرافها
        (crossfade ثانيتين) لتدور بدون قطع. هذا تعديل مسموح به في الرخصة.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: 'right', opacity: 0.75 }}>
              <th style={{ padding: '8px 6px', borderBottom: '1px solid rgba(255,255,255,.2)' }}>اللغة</th>
              <th style={{ padding: '8px 6px', borderBottom: '1px solid rgba(255,255,255,.2)' }}>نوع الدرس</th>
              <th style={{ padding: '8px 6px', borderBottom: '1px solid rgba(255,255,255,.2)' }}>المقطع</th>
              <th style={{ padding: '8px 6px', borderBottom: '1px solid rgba(255,255,255,.2)' }}>المؤلف والترخيص</th>
            </tr>
          </thead>
          <tbody>
            {tracks.map((track) => (
              <tr key={track.slug}>
                <td style={{ padding: '8px 6px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
                  {track.langLabel}
                </td>
                <td style={{ padding: '8px 6px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
                  {VARIANT_LABEL[track.variant]}
                </td>
                <td style={{ padding: '8px 6px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
                  «{track.title}»
                </td>
                <td style={{ padding: '8px 6px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
                  {track.author} ·{' '}
                  <a href={track.licenceUrl} target="_blank" rel="noreferrer" style={{ color: '#f5a623' }}>
                    CC BY 4.0
                  </a>{' '}
                  ·{' '}
                  <a href={track.sourceUrl} target="_blank" rel="noreferrer" style={{ color: '#f5a623' }}>
                    incompetech.com
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 32 }}>المؤثرات الصوتية</h2>
      <p style={{ opacity: 0.85 }}>
        أصوات الأزرار والإجابات الصحيحة والغلط والكومبو ونهاية الدرس مُولَّدة داخل
        التطبيق نفسه بمحرك الصوت في المتصفح (Web Audio) — لا ملفات صوتية خارجية ولا
        تراخيص طرف ثالث عليها. تُشغَّل كلها من سياق صوتي واحد، وبتخفض موسيقى الخلفية
        وقت التشغيل.
      </p>

      <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 32 }}>أصوات النطق والرسومات</h2>
      <p style={{ opacity: 0.85 }}>
        نطق الكلمات في الدروس عبر خدمة TTS الداخلية وتسجيلات اصطناعية (Piper / SIWIS،
        CC BY 4.0) وملفات مشروع Pixa. مصادر بقية أصول المنصة — الرسومات والحروف
        والخرائط — موجودة في{' '}
        <a href="/artwork-credits.html" style={{ color: '#f5a623' }}>
          صفحة مصادر الرسومات
        </a>
        .
      </p>
    </main>
  );
}
