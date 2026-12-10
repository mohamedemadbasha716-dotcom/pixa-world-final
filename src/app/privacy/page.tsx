'use client';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Lock, EyeOff, UserCheck, Mic, Database, Users, Server, Clock, MessageCircle, RefreshCw } from 'lucide-react';
import { useRouter } from 'next/navigation';

const UPDATED = '10 ديسمبر 2026';

function Card({ color, icon, title, children }: { color: string; icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-sm hover:bg-white/[0.07] transition-colors">
      <h2 className="flex items-center gap-3 text-xl font-black mb-4" style={{ color }}>
        {icon} {title}
      </h2>
      <div className="text-gray-300 leading-relaxed font-medium space-y-3">{children}</div>
    </div>
  );
}

export default function PrivacyPolicyPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#07090D] text-white font-sans selection:bg-[#FF4D6D] selection:text-white" dir="rtl">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#4CC9F0]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#FF4D6D]/10 rounded-full blur-[100px]" />
      </div>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-12 md:py-20">
        <button
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-xl border border-white/5 mb-8 w-fit"
        >
          <ArrowLeft size={16} /> العودة للرئيسية
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <div className="inline-flex items-center gap-2 bg-[#06D6A0]/20 border border-[#06D6A0]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#6ee7b7] mb-4">
            <ShieldCheck size={16} /> خصوصية الأطفال أولًا
          </div>
          <h1 className="text-3xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4">
            سياسة الخصوصية
          </h1>
          <p className="text-gray-400 font-medium">نحن نضع أمان طفلك الرقمي في قمة أولوياتنا.</p>
          <p className="text-gray-500 text-sm font-bold mt-2">آخر تحديث: {UPDATED}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-6">

          <Card color="#FF4D6D" icon={<EyeOff size={24} />} title="1. بيئة خالية من الإعلانات">
            <p>
              نلتزم في <span dir="ltr" className="text-white font-bold">PIXA WORLD</span> بتقديم بيئة تعليمية نقية. المنصة لا تحتوي على أي إعلانات تجارية،
              ولا على أي أدوات تتبع إعلانية (Tracking Pixels)، ولا نبيع بيانات الأطفال أو نشاركها لأغراض تسويقية.
            </p>
            <p>
              الإعلانات التي تراها على فيسبوك أو إنستجرام هي إعلانات ننشرها عن المنصة، وليست إعلانات تظهر داخل التطبيق نفسه.
            </p>
          </Card>

          <Card color="#4CC9F0" icon={<UserCheck size={24} />} title="2. المعلومات التي نجمعها وكيفية استخدامها">
            <p>نجمع الحد الأدنى من البيانات اللازمة لتشغيل المنصة، وتشمل:</p>
            <ul className="space-y-3 list-disc list-inside px-4">
              <li><strong className="text-white">بيانات ولي الأمر:</strong> البريد الإلكتروني (لإنشاء الحساب، وتفعيل الاشتراك، وإرسال تقارير مستوى الطفل).</li>
              <li><strong className="text-white">بيانات الطفل:</strong> الاسم الأول (أو اسم مستعار) والعمر، وذلك لتخصيص التجربة التعليمية.</li>
              <li><strong className="text-white">بيانات التقدم (Progress Data):</strong> الدروس المكتملة، النقاط، الأوسمة، والنجوم المحققة، لضمان استمرارية تجربة التعلم.</li>
            </ul>
            <p>
              لا نطلب من الطفل بريدًا إلكترونيًا، ولا رقم هاتف، ولا صورًا، ولا أي بيانات تواصل. الحساب يُنشأ ببريد ولي الأمر، وولي الأمر هو المسؤول عنه.
            </p>
          </Card>

          <Card color="#9D4EDD" icon={<Mic size={24} />} title="3. الميكروفون والتعرف على الصوت">
            <p>
              بعض أنشطة النطق تستخدم الميكروفون <strong className="text-white">اختياريًا</strong> لتدريب الطفل على الكلمات. المايك لا يعمل إلا بعد ضغط الطفل على الزر وموافقته،
              وفي كل نشاط يوجد زر تخطّي لإكمال الدرس من غير استخدام المايك.
            </p>
            <p>
              التعرف على الكلام يتم داخل المتصفح نفسه، عن طريق خدمة التعرف المدمجة في المتصفح (مثل Chrome أو Safari).
              وهذا يعني أن الصوت قد يُرسل إلى مزوّد خدمة المتصفح (مثل جوجل أو آبل) لتحويله إلى نص، ويخضع لسياسة الخصوصية الخاصة بهم.
            </p>
            <p>
              <strong className="text-white">نحن لا نسجّل صوت طفلك، ولا نخزّنه، ولا يصل إلينا.</strong> الذي يصل إلى الصفحة هو النص المكتوب الذي تعرّف عليه المتصفح،
              ونستخدمه في الصفحة فقط لمقارنته بالكلمة المطلوبة، ثم يختفي مع إغلاق النشاط.
            </p>
          </Card>

          <Card color="#06D6A0" icon={<Users size={24} />} title="4. الأطفال تحت 13 سنة وموافقة ولي الأمر">
            <p>
              المنصة مخصّصة للأطفال ويستخدمها الطفل بإشراف ولي الأمر. إنشاء الحساب يتم ببريد ولي الأمر، وباستخدامه للمنصة فإن ولي الأمر يقرّ بأنه مسؤول عن حساب طفله وعن استخدامه للتطبيق.
            </p>
            <p>
              لا نجمع من الطفل أي بيانات تتجاوز ما هو مذكور في القسم الثاني، ولا نطلب منه مشاركة أي معلومة شخصية عن نفسه أو عن أسرته داخل الدروس.
            </p>
            <p>
              لا نقدّم خدمة إعلانات موجهة للأطفال، ولا نستخدم بياناتهم لبناء ملفات تعريف سلوكية.
            </p>
          </Card>

          <Card color="#FFD700" icon={<Server size={24} />} title="5. الجهات التي تساعدنا في تشغيل المنصة">
            <p>نستخدم خدمات تقنية محدودة لتشغيل التطبيق، ولا تستخدم بيانات الأطفال لأي غرض آخر:</p>
            <ul className="space-y-3 list-disc list-inside px-4">
              <li><strong className="text-white">Supabase:</strong> قاعدة البيانات التي تُحفظ فيها بيانات الحساب والتقدم.</li>
              <li><strong className="text-white">Vercel:</strong> استضافة الموقع وتشغيل التطبيق.</li>
              <li><strong className="text-white">خدمة التعرف على الصوت في المتصفح:</strong> لتحويل الكلام إلى نص، كما هو موضح في القسم الثالث.</li>
            </ul>
            <p>
              الاشتراك المدفوع يتم بالتحويل على المحفظة أو إنستاباي مع إرسال صورة الإيصال على واتساب. <strong className="text-white">نحن لا نطلب ولا نخزّن أرقام بطاقات بنكية.</strong>
            </p>
          </Card>

          <Card color="#FF6B35" icon={<Lock size={24} />} title="6. أمن البيانات وحمايتها">
            <p>
              تُحفظ بيانات الحسابات والتقدم التعليمي في قواعد بيانات مؤمّنة على Supabase، والوصول إليها محصور بولي الأمر وفريق الدعم الفني عند الحاجة فقط.
              الاتصال بالموقع يتم عبر HTTPS، وكلمات المرور لا تُخزّن كنص صريح.
            </p>
          </Card>

          <Card color="#4CC9F0" icon={<Clock size={24} />} title="7. مدة الاحتفاظ بالبيانات">
            <p>
              نحتفظ ببيانات الحساب وبيانات التقدم طالما الحساب قائم، لأنها هي التي تجعل الطفل يكمل من حيث توقف.
              عند طلب حذف الحساب يُحذف الحساب وبيانات التقدم الخاصة به، ولم يبقَ لنا ما نستخدمه بعد ذلك.
            </p>
          </Card>

          <Card color="#06D6A0" icon={<Database size={24} />} title="8. حقوق ولي الأمر">
            <p>
              بصفتك ولي الأمر، تمتلك الحق الكامل في مراجعة بيانات طفلك، تعديلها، أو طلب حذف الحساب نهائيًا.
              يمكنك أيضًا سؤالنا عن أي بيان محفوظ عن طفلك، أو الاعتراض على طريقة استخدامه.
            </p>
          </Card>

          <Card color="#9D4EDD" icon={<MessageCircle size={24} />} title="9. التواصل معنا">
            <p>
              لأي سؤال عن الخصوصية أو لطلب حذف بيانات: راسلنا على واتساب <b dir="ltr" className="text-white">01515023109</b>،
              وبنرد على الطلب في نفس وسيلة التواصل، وبنعالج طلبات الحذف في أقرب وقت.
            </p>
          </Card>

          <Card color="#FFD700" icon={<RefreshCw size={24} />} title="10. تحديثات هذه السياسة">
            <p>
              قد نحدّث هذه السياسة عند إضافة ميزة جديدة تخصّ البيانات. تاريخ آخر تحديث مكتوب أعلى الصفحة،
              وأي تغيير جوهري سنوضّحه على المنصة.
            </p>
          </Card>

        </motion.div>
      </main>
    </div>
  );
}
