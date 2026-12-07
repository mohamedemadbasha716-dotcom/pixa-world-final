import Link from 'next/link';

const WALLET='01515023109';

export default function Checkout(){return <main dir="rtl" className="min-h-screen bg-[#1a1034] text-white p-8 grid place-items-center"><section className="max-w-xl space-y-6"><h1 className="text-3xl font-black text-center">طريقة الاشتراك والدفع</h1>

<ol className="space-y-5 leading-8 list-none">
<li className="rounded-2xl bg-white/5 border border-white/10 p-5"><span className="font-black text-purple-300">١ · حوّل المبلغ</span><br/>حوّل سعر الباقة على رقم المحفظة <b dir="ltr" className="text-lg">{WALLET}</b> — ينفع بإنستاباي من أي بنك، أو من أي محفظة إلكترونية على نفس الرقم. مفيش عنوان إنستاباي منفصل.</li>
<li className="rounded-2xl bg-white/5 border border-white/10 p-5"><span className="font-black text-purple-300">٢ · اكتب إيميل حسابك في سبب التحويل</span><br/>نفس الإيميل اللي سجلت به في Pixa World، عشان نفعّل الباقة على الحساب الصح.</li>
<li className="rounded-2xl bg-white/5 border border-white/10 p-5"><span className="font-black text-purple-300">٣ · ابعت صورة الإيصال</span><br/>على واتساب على نفس الرقم <b dir="ltr">{WALLET}</b>، وبيتم تفعيل اشتراكك يدويًا ويصلك تأكيد.</li>
</ol>

<p className="leading-8 text-sm text-purple-200/80">التفعيل يدوي بعد مراجعة التحويل، عادة في نفس اليوم. بدون تجديد تلقائي، وبدون تحصيل من خلال هذه الصفحة، والدفع كله على رقم المحفظة فقط.</p>

<div className="text-center space-y-3"><Link className="block underline" href="/plans">رجوع للباقات</Link><Link className="block underline" href="/">الكتب والدروس المجانية</Link></div><p className="leading-8 rounded-2xl bg-white/5 border border-white/10 p-5"><b>الإلغاء والاسترداد:</b> الاشتراك مش بيتجدد تلقائيًا وبيوقف لوحده في نهاية المدة. لو عايز تلغي أو تطلب استرداد، ابعت على واتساب نفس الرقم قبل ما تبدأ الدروس، والطلب بيتراجع يدويًا وبنرد على نفس وسيلة الدفع.</p></section></main>}
