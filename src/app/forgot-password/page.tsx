'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, ArrowRight, Loader2, KeyRound, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) { setError('الايميل مش صح'); return; }

    setLoading(true);
    try {
      // The route rate-limits per email and per IP, then sends the mail itself.
      // Its answer is the same whether or not the address has an account.
      await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
    } catch {
      // The reply is the same either way, so a network blip shows the same screen.
    } finally {
      setLoading(false);
      setSent(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a3e] via-[#2d1b4e] to-[#1e1b4b] text-white font-sans" dir="rtl">
      <main className="min-h-screen flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white/[0.06] border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-2xl space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-[#4CC9F0] to-[#9D4EDD] flex items-center justify-center">
              <KeyRound size={26} />
            </div>
            <h1 className="text-2xl font-black">نسيت كلمة السر؟</h1>
            <p className="text-gray-300 text-sm font-medium">
              اكتب إيميلك وهنبعتلك لينك تعمل بيه كلمة سر جديدة.
            </p>
          </div>

          {sent ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-sm font-bold leading-relaxed">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                <span>
                  لو الإيميل ده مسجل عندنا، بعتنالك رسالة فيها لينك لإعادة تعيين كلمة السر.
                  اللينك صالح ١٥ دقيقة وبيشتغل مرة واحدة بس.
                </span>
              </div>
              <p className="text-white/50 text-xs font-bold leading-relaxed">
                مبعتنالكش حاجة؟ استنى دقيقة وشوف مجلد الرسائل غير المرغوب فيها، أو جرّب تاني بعد شوية.
              </p>
              <button
                onClick={() => router.push('/login')}
                className="w-full py-3.5 rounded-2xl font-black text-sm bg-white/10 hover:bg-white/15 transition-colors flex items-center justify-center gap-2"
              >
                رجوع لتسجيل الدخول
                <ArrowRight size={16} className="rotate-180" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-white/80 flex items-center gap-2">
                  <Mail size={14} className="text-[#9D4EDD]" />
                  الايميل
                </label>
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-2xl bg-white/[0.06] border-2 border-white/10 text-white placeholder:text-white/30 font-bold outline-none focus:border-[#9D4EDD] transition-all"
                  dir="ltr" disabled={loading} required
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-sm font-bold text-center">
                  ⚠️ {error}
                </div>
              )}

              <button
                type="submit" disabled={loading}
                className="w-full py-4 rounded-2xl font-black text-base text-white shadow-2xl shadow-[#4CC9F0]/30 flex items-center justify-center gap-3 disabled:opacity-70"
                style={{ background: 'linear-gradient(135deg, #4CC9F0, #9D4EDD)' }}
              >
                {loading ? (<><Loader2 size={20} className="animate-spin" /><span>جاري الإرسال...</span></>) : (<><span>ابعتلي لينك الاستعادة</span></>)}
              </button>

              <button
                type="button" onClick={() => router.push('/login')}
                className="w-full text-center text-white/60 hover:text-white text-sm font-bold transition-colors"
              >
                رجوع لتسجيل الدخول
              </button>
            </form>
          )}
        </motion.div>
      </main>
    </div>
  );
}
