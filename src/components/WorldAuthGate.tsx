'use client';
import Link from 'next/link';

/**
 * البوابة اللي بتظهر قبل ما الرحلة تفتح، واحدة لكل العوالم الستة.
 *
 * ليه واحدة: كل عالم كان فيه نسخة من نفس الشاشة، وبعض النسخ كانت سطر واحد
 * بيعرض رسالة ولينك دخول بس — من غير لوحة فشل ومن غير إعادة محاولة، فلو
 * الاتصال وقع أو السيرفر ما ردّش، الشاشة بتفضل واقفة على كلام مفيش تحته حاجة
 * تُضغط. النسخة الواحدة دي بتضمن إن كل باب فيه نفس التلات حالات:
 *   checking — بنفتح رحلتك (مفيش رسالة فشل قبل ما نعرف إن فيه فشل فعلاً)
 *   login    — الحساب مش داخل، والطريق الوحيد للمتابعة هو الدخول
 *   failed   — التحقق فشل أو أخد وقت أطول من المعتاد: الرسالة، «إعادة المحاولة»،
 *              ولينك الدخول كطريق تاني لو المشكلة في الحساب نفسه
 *
 * الحالة كلها من الصفحة: الضغط على «إعادة المحاولة» بيمسح سبب الفشل ويرجّع الشاشة
 * لحالة checking، فالشاشة بتتغير في اللحظة اللي الضغط فيها، ولو الفحص فشل تاني بترجع
 * اللوحة بسببها. مفيش حالة داخلية هنا، لأن أي علم داخلي بيفضل عالق لو الفشل اتكرر
 * بنفس النص.
 * الحالة بتيجي من الصفحة، مش من نص الرسالة، عشان الحالة تبقى معروفة مش مُخمّنة.
 */
export type WorldGateState = 'checking' | 'login' | 'failed';

const SLOW_MESSAGE = 'الاتصال أخد وقت أطول من المعتاد. اضغط إعادة المحاولة، ولو المشكلة كمّلت استنى شوية وجرّب تاني.';
const NETWORK_MESSAGE = 'الاتصال بالسيرفر اتقطع قبل ما نتأكد من حسابك. اضغط إعادة المحاولة.';

// سبب الفشل بييجي أحياناً نص إنجليزي من المتصفح نفسه زي "Failed to fetch". ده مش كلام
// يتقال لطفل ولا لولي أمر في منتج عربي، فالسبب المعروف بيتبدّل بجملة عربية، وأي سبب تاني
// بيفضل زي ما هو عشان ما نضيّعش معلومة حقيقية.
function humanReason(text?: string): string {
  const t = (text || '').trim();
  if (!t) return SLOW_MESSAGE;
  if (/failed to fetch|networkerror|load failed|fetch failed|network request failed/i.test(t)) return NETWORK_MESSAGE;
  return t;
}

export default function WorldAuthGate({
  state,
  world,
  message,
  warning,
  onRetry,
}: {
  state: WorldGateState;
  /** اسم العالم اللي البوابة دي بتحرسه، عشان الشاشة تقول أي باب وقف */
  world: string;
  message?: string;
  warning?: string;
  onRetry?: () => void;
}) {
  return (
    <main className="language-world opening-world" dir="rtl" aria-busy={state === 'checking'}>
      {state === 'login' ? (
        <section>
          <p className="gate-world-label">رحلة {world}</p>
          <h1>سجّل دخولك للمتابعة</h1>
          <p role="status">{message}</p>
          <Link href="/login">دخول المنصة</Link>
        </section>
      ) : state === 'failed' ? (
        <section>
          <p className="gate-world-label">رحلة {world}</p>
          <h1>مش قادرين نفتح الرحلة</h1>
          <p role="alert">{humanReason(warning || message)}</p>
          <button type="button" onClick={onRetry}>إعادة المحاولة</button>
          <Link href="/login">دخول المنصة</Link>
        </section>
      ) : (
        <div className="lesson-opening-placeholder" aria-label="فتح الرحلة">
          <span role="status">بنفتح رحلتك...</span>
        </div>
      )}
    </main>
  );
}
