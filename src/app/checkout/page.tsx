import Link from 'next/link';
import {EGYPT_PLANS,planDevicesText} from '@/lib/billing/egyptPlans.mjs';
import {WALLET_NUMBER as WALLET} from '@/lib/contact';
import {CopyWalletButton,SendReceiptButton} from '@/components/CheckoutActions';

export default async function Checkout({searchParams}:{searchParams?:Promise<Record<string,string|string[]|undefined>>}={}){
const sp=(await searchParams)||{};const raw=typeof sp.plan==='string'?sp.plan:'';const chosen=Object.hasOwn(EGYPT_PLANS,raw)?EGYPT_PLANS[raw as keyof typeof EGYPT_PLANS]:null;const money=(m:number)=>String(m/100)+' جنيه مصري';
return <main dir="rtl" className="min-h-screen bg-[#1a1034] text-white px-5 py-8 grid place-items-center"><section className="w-full max-w-xl space-y-6"><h1 className="text-3xl font-black text-center">اشترك في 3 خطوات</h1>
{chosen?<div className="rounded-2xl bg-purple-700/30 border border-purple-300/50 p-5 text-center leading-8"><div className="text-sm text-purple-200">الباقة اللي اخترتها</div><div className="text-xl font-black">{chosen.label}</div><div className="text-3xl font-black">{money(chosen.amountMinor)}</div><div className="text-sm text-purple-200">الأجهزة: {planDevicesText(chosen.id)}</div></div>:<div className="rounded-2xl bg-white/5 border border-white/10 p-5 leading-8"><div className="font-black mb-2">اختار الباقة وشوف السعر</div>{Object.values(EGYPT_PLANS).map(pl=><Link key={pl.id} href={"/checkout?plan="+pl.id} className="flex items-center justify-between rounded-xl bg-white/10 p-3 mb-2 min-h-[44px]"><span className="flex flex-col"><span>{pl.label}</span><span className="text-[11px] text-purple-200">الأجهزة: {planDevicesText(pl.id)}</span></span><b>{money(pl.amountMinor)}</b></Link>)}</div>}

<ol className="space-y-5 leading-8 list-none">
<li className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-3"><div className="font-black text-purple-300">١ · حوّل المبلغ على رقم المحفظة</div><div>{chosen?<>حوّل <b>{money(chosen.amountMinor)}</b> من أي محفظة إلكترونية أو بإنستاباي من أي بنك، على الرقم ده:</>:<>حوّل سعر الباقة اللي هتختارها فوق، من أي محفظة إلكترونية أو بإنستاباي من أي بنك، على الرقم ده:</>}</div><div className="flex flex-wrap items-center gap-3"><b dir="ltr" className="text-2xl tracking-wider">{WALLET}</b><CopyWalletButton/></div></li>
<li className="rounded-2xl bg-white/5 border border-white/10 p-5"><div className="font-black text-purple-300">٢ · اكتب إيميل حسابك في سبب التحويل</div>نفس الإيميل اللي سجلت بيه في Pixa World، عشان نفعّل الباقة على الحساب الصح.</li>
<li className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-3"><div className="font-black text-purple-300">٣ · ابعت صورة الإيصال</div><div>دوس على الزرار، هيفتحلك واتساب والرسالة مكتوبة. ضيف صورة الإيصال وابعت.</div><SendReceiptButton planLabel={chosen?.label} amountText={chosen?money(chosen.amountMinor):undefined}/></li>
</ol>

<p className="leading-8 text-sm text-purple-200/80">بنفعّل الاشتراك بعد ما نراجع التحويل، وعادةً في نفس اليوم، ويوصلك تأكيد على واتساب. مفيش تجديد تلقائي ومفيش أي خصم من غير ما تحوّل بنفسك.</p>

<div className="text-center space-y-3"><Link className="block underline" href="/plans">رجوع للباقات</Link><Link className="block underline" href="/books">جرّب الدروس المجانية</Link></div><p className="leading-8 rounded-2xl bg-white/5 border border-white/10 p-5"><b>الإلغاء والاسترداد:</b> الاشتراك مش بيتجدد تلقائيًا وبيوقف لوحده في نهاية المدة. لو عايز تلغي أو تطلب استرداد، ابعت على واتساب نفس الرقم قبل ما تبدأ الدروس، والطلب بيتراجع يدويًا وبنرد على نفس وسيلة الدفع.</p></section></main>}
