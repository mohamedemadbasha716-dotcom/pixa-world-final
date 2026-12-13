'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Eye, EyeOff, Loader2, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Phase = 'checking' | 'ready' | 'invalid' | 'done';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('checking');
  const [reason, setReason] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // The emailed link carries a single-use token_hash. Verifying it here gives a
  // recovery session, which is the only thing that can set a new password.
  useEffect(() => {
    let alive = true;
    const run = async () => {
      const params = new URLSearchParams(window.location.search);
      const tokenHash = params.get('token_hash');
      const type = params.get('type') || 'recovery';
      const linkError = params.get('error_description') || params.get('error');

      if (linkError) {
        if (alive) { setReason('اللينك ده مش شغال أو انتهت صلاحيته.'); setPhase('invalid'); }
        return;
      }

      if (tokenHash) {
        const { error: verifyError } = await supabase.auth.verifyOtp({ type: 'recovery', token_hash: tokenHash });
        if (!alive) return;
        if (verifyError) { setReason('اللينك ده انتهت صلاحيته أو استخدمته قبل كده.'); setPhase('invalid'); return; }
        // Clean the token out of the address bar so a refresh cannot replay it.
        window.history.replaceState({}, '', '/reset-password');
        setPhase('ready');
        return;
      }

      // Default Supabase recovery mail: the link comes back as ?code= (PKCE) or
      // as a #access_token hash. Both end in a recovery session.
      const code = params.get('code');
      if (code) {
        const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
        if (!alive) return;
        window.history.replaceState({}, '', '/reset-password');
        if (exchangeError) { setReason('اللينك ده انتهت صلاحيته أو استخدمته قبل كده.'); setPhase('invalid'); return; }
        setPhase('ready');
        return;
      }

      const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
      const accessToken = hash.get('access_token');
      const refreshToken = hash.get('refresh_token');
      if (accessToken && refreshToken) {
        const { error: sessionError } = await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
        if (!alive) return;
        window.history.replaceState({}, '', '/reset-password');
        if (sessionError) { setReason('اللينك ده انتهت صلاحيته أو استخدمته قبل كده.'); setPhase('invalid'); return; }
        setPhase('ready');
        return;
      }

      // No token in the URL: a signed-in user changing their own password.
      const { data } = await supabase.auth.getSession();
      if (!alive) return;
      setPhase(data.session ? 'ready' : 'invalid');
      if (!data.session) setReason('افتح اللينك اللي بعتناه على إيميلك، أو سجّل دخولك الأول.');
    };
    run();
    return () => { alive = false; };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError('كلمة السر لازم تكون 6 أحرف على الأقل'); return; }
    if (password !== confirm) { setError('كلمتين السر مش متطابقين'); return; }

    setSaving(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) {
      setSaving(false);
      setError(updateError.message.includes('same') ? 'كلمة السر الجديدة لازم تكون مختلفة عن القديمة' : 'حصلت مشكلة، جرّب تاني');
      return;
    }

    // Invalidate every existing session for this account, including this one.
    await supabase.auth.signOut({ scope: 'global' }).catch(() => {});
    setSaving(false);
    setPhase('done');
    setTimeout(() => router.replace('/login'), 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a3e] via-[#2d1b4e] to-[#1e1b4b] text-white font-sans" dir="rtl">
      <main className="min-h-screen flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white/[0.06] border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-2xl space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-[#4CC9F0] to-[#9D4EDD] flex items-center justify-center">
              <ShieldCheck size={26} />
            </div>
            <h1 className="text-2xl font-black">كلمة سر جديدة</h1>
          </div>

          {phase === 'checking' && (
            <div className="flex items-center justify-center gap-3 py-6 text-white/70 font-bold text-sm">
              <Loader2 size={18} className="animate-spin" /> بنتحقق من اللينك...
            </div>
          )}

          {phase === 'invalid' && (
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-200 text-sm font-bold leading-relaxed">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <span>{reason}</span>
              </div>
              <button
                onClick={() => router.push('/forgot-password')}
                className="w-full py-3.5 rounded-2xl font-black text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #4CC9F0, #9D4EDD)' }}
              >
                اطلب لينك جديد
              </button>
            </div>
          )}

          {phase === 'done' && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-sm font-bold leading-relaxed">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                <span>اتغيرت كلمة السر. سجّل دخولك بيها، وكل الأجهزة التانية اتعملها خروج.</span>
              </div>
              <button
                onClick={() => router.replace('/login')}
                className="w-full py-3.5 rounded-2xl font-black text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #4CC9F0, #9D4EDD)' }}
              >
                تسجيل الدخول
              </button>
            </div>
          )}

          {phase === 'ready' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-white/80 flex items-center gap-2">
                  <Lock size={14} className="text-[#FFD700]" /> كلمة السر الجديدة
                </label>
                <div className="relative">
                  <input
                    type={show ? 'text' : 'password'} value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-4 py-3 pl-12 rounded-2xl bg-white/[0.06] border-2 border-white/10 text-white placeholder:text-white/30 font-bold outline-none focus:border-[#FFD700] transition-all"
                    dir="ltr" disabled={saving} required
                  />
                  <button type="button" onClick={() => setShow(!show)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors">
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-white/80 flex items-center gap-2">
                  <Lock size={14} className="text-[#FFD700]" /> أكد كلمة السر
                </label>
                <input
                  type={show ? 'text' : 'password'} value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="••••••"
                  className="w-full px-4 py-3 rounded-2xl bg-white/[0.06] border-2 border-white/10 text-white placeholder:text-white/30 font-bold outline-none focus:border-[#FFD700] transition-all"
                  dir="ltr" disabled={saving} required
                />
              </div>

              <p className="text-white/45 text-xs font-bold">6 أحرف على الأقل، زي شروط التسجيل.</p>

              {error && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-sm font-bold text-center">
                  ⚠️ {error}
                </div>
              )}

              <button
                type="submit" disabled={saving}
                className="w-full py-4 rounded-2xl font-black text-base text-white shadow-2xl shadow-[#4CC9F0]/30 flex items-center justify-center gap-3 disabled:opacity-70"
                style={{ background: 'linear-gradient(135deg, #4CC9F0, #9D4EDD)' }}
              >
                {saving ? (<><Loader2 size={20} className="animate-spin" /><span>جاري الحفظ...</span></>) : (<span>احفظ كلمة السر</span>)}
              </button>
            </form>
          )}
        </motion.div>
      </main>
    </div>
  );
}
