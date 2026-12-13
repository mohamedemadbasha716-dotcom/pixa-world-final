'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, Search, CheckCircle2, UserPlus, 
  CalendarClock, Zap, Lock, AlertCircle, ArrowLeft,
  Crown, Gauge, RefreshCw, Monitor, Unplug
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { isPlatformOwner } from '@/lib/accountAccess';
import { useRouter } from 'next/navigation';

export default function AdminPanelPage() {
  const router = useRouter();
  
  // 🔒 حالات الحماية
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);
  useEffect(() => {
    let alive = true;
    const check = async () => { const owner = await isPlatformOwner(); if (alive) { setIsAuthenticated(owner); setCheckingAccess(false); } };
    check();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => { setIsAuthenticated(false); setTimeout(check, 0); });
    return () => { alive = false; subscription.unsubscribe(); };
  }, []);

  // 📝 حالات البحث وتفعيل الاشتراك
  const [emailInput, setEmailInput] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [monthsToAdd, setMonthsToAdd] = useState(1);
  const [amountInput, setAmountInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // 📊 حالة جلب بيانات المستخدم
  const [foundUser, setFoundUser] = useState<any>(null);
  const [resetMsg, setResetMsg] = useState('');

  // إرسال لينك استعادة كلمة السر لحساب ظاهر في اللوحة (المدير فقط)
  const handleSendReset = async () => {
    if (!foundUser?.email) return;
    setResetMsg('');
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { setResetMsg('❌ محتاج تسجيل دخول تاني.'); return; }
      const res = await fetch('/api/admin/send-password-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ email: foundUser.email }),
      });
      setResetMsg(res.ok
        ? '✅ اتبعتلهم لينك استعادة كلمة السر، صالح ١٥ دقيقة وبيشتغل مرة واحدة.'
        : '❌ معرفتش أبعت اللينك، جرّب تاني.');
    } catch {
      setResetMsg('❌ معرفتش أبعت اللينك، جرّب تاني.');
    }
  };

  // 📡 الإنذار المبكر: استهلاك الباقة المجانية
  const [usage, setUsage] = useState<any>(null);
  const [usageError, setUsageError] = useState('');
  const [usageLoading, setUsageLoading] = useState(false);
  const loadUsage = async () => {
    setUsageLoading(true);
    setUsageError('');
    try {
      const { data, error } = await supabase.rpc('pixa_usage_report');
      if (error) throw error;
      setUsage(data);
    } catch {
      setUsageError('تعذر تحميل بيانات الاستهلاك - هل تم تطبيق migrations/early-warning.sql؟');
    } finally {
      setUsageLoading(false);
    }
  };
  useEffect(() => { if (isAuthenticated) loadUsage(); }, [isAuthenticated]);

  // 🖥️ أجهزة الحساب: المدير يشوف الأجهزة المسجّلة على أي حساب ويفصل واحد لو احتاج.
  type AdminDevice = { device_id: string; label: string | null; primary: boolean; first_seen: string; last_seen: string };
  type AdminDevices = { plan: string | null; limit: number; devices: AdminDevice[] };
  const [devices, setDevices] = useState<AdminDevices | null>(null);
  const [devicesError, setDevicesError] = useState('');
  const [devicesBusy, setDevicesBusy] = useState<string | null>(null);
  const loadDevices = async (userId: string) => {
    setDevicesError('');
    try {
      const { data, error } = await supabase.rpc('pixa_admin_devices', { p_user: userId });
      if (error) throw error;
      setDevices(data);
    } catch {
      setDevices(null);
      setDevicesError('تعذر تحميل أجهزة الحساب - هل تم تطبيق migrations/device-limits.sql؟');
    }
  };
  const freeAccountDevice = async (userId: string, deviceId: string) => {
    setDevicesBusy(deviceId);
    try {
      const { error } = await supabase.rpc('pixa_admin_device_free', { p_user: userId, p_device: deviceId });
      if (error) throw error;
      await loadDevices(userId);
    } catch {
      setDevicesError('تعذر فصل الجهاز، جرب تاني.');
    } finally {
      setDevicesBusy(null);
    }
  };

  // -------------------------------------------------------------
  // 1. تسجيل دخول الأدمن
  // -------------------------------------------------------------
  // -------------------------------------------------------------
  // 2. البحث عن المستخدم بالإيميل
  // -------------------------------------------------------------
  const handleSearchUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    setFoundUser(null);
    setDevices(null);
    setDevicesError('');

    if (!emailInput.trim()) {
      setErrorMsg('اكتب الإيميل الأول يا بطل!');
      setIsLoading(false);
      return;
    }

    try {
      const { data: profileData, error: profileError } = await supabase.rpc('pixa_admin_find_account', { p_email: emailInput.trim() });

      // فشل الاتصال أو صلاحية: مشكلة حقيقية
      if (profileError) {
        console.error('admin search failed:', profileError);
        setErrorMsg('حصلت مشكلة في البحث، جرب تاني.');
        return;
      }

      // مفيش حساب بالإيميل ده: مش خطأ، لازم نقولها بوضوح
      if (!profileData) {
        setErrorMsg('مفيش حساب بالإيميل ده. راجع الإيميل، أو اطلب من ولي الأمر يسجّل حساب جديد.');
        return;
      }

      setFoundUser({
        ...profileData,
        subscription: profileData.subscription || null
      });
      setDevices(null);
      loadDevices(profileData.id);

    } catch (err) {
      console.error('admin search crashed:', err);
      setErrorMsg('حصلت مشكلة في البحث، جرب تاني.');
    } finally {
      setIsLoading(false);
    }
  };

  // -------------------------------------------------------------
  // 3. تفعيل أو تجديد الاشتراك
  // -------------------------------------------------------------
  const handleActivateSubscription = async () => {
    if (!foundUser) return;
    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const amountText = amountInput.trim().replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
      const amount = amountText === '' ? null : Number(amountText);
      if (amount !== null && (!Number.isFinite(amount) || amount <= 0)) { setErrorMsg('❌ المبلغ لازم يكون رقم أكبر من صفر، أو سيبه فاضي لو التفعيل مجاني.'); setIsLoading(false); return; }
      const { error: insertError } = await supabase.rpc('pixa_admin_extend_subscription', {
        p_user: foundUser.id, p_plan: selectedPlan, p_amount_egp: amount,
      });
      if (insertError) throw insertError;
      setSuccessMsg('✅ تم تفعيل الاشتراك بنجاااح! الدروس اتفتحت.');
      
      // تحديث البيانات في الشاشة فوراً
      handleSearchUser({ preventDefault: () => {} } as any);

    } catch (err) {
      setErrorMsg('❌ حصلت مشكلة في التفعيل، راجع الداتابيز.');
    } finally {
      setIsLoading(false);
    }
  };


  // ==============================================================
  // 🔒 شاشة تسجيل الدخول
  // ==============================================================
  if (!isAuthenticated) {
    return <main className="min-h-screen bg-[#07090D] text-white flex items-center justify-center p-6" dir="rtl"><section className="max-w-md text-center space-y-5"><ShieldCheck size={48} className="mx-auto" /><h1 className="text-2xl font-bold">إدارة الحسابات</h1><p>{checkingAccess ? 'جاري التحقق من صلاحية الحساب...' : 'هذه الصفحة متاحة لحساب مدير المنصة فقط. سجل الدخول بحسابك المعتمد.'}</p><button className="rounded-xl bg-blue-600 px-6 py-3" onClick={() => router.push('/login')}>تسجيل الدخول</button></section></main>;
  }

  // ==============================================================
  // 🛠️ لوحة الأدمن الرئيسية
  // ==============================================================
  return (
    <div className="min-h-screen bg-[#07090D] text-white font-sans" dir="rtl">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#07090D]/80 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h1 className="font-black text-lg leading-tight">لوحة تحكم الأدمن</h1>
              <p className="text-[10px] text-blue-400 font-bold">تفعيل الاشتراكات اليدوي</p>
            </div>
          </div>
          <button onClick={() => router.push('/')} className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
            <ArrowLeft size={14} /> الرئيسية
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        
        {/* 1. قسم البحث */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
          <h2 className="text-lg font-black mb-4 flex items-center gap-2 text-blue-400">
            <Search size={20} /> البحث عن حساب
          </h2>
          <form onSubmit={handleSearchUser} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value.toLowerCase())}
              placeholder="اكتب إيميل ولي الأمر هنا..."
              className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-blue-500 transition-colors"
              dir="ltr"
            />
            <button type="submit" disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-black text-sm disabled:opacity-50 transition-colors whitespace-nowrap">
              {isLoading ? 'جاري البحث...' : 'ابحث 🔍'}
            </button>
          </form>
          
          {errorMsg && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} 
              className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold flex items-center gap-2">
              <AlertCircle size={16} /> {errorMsg}
            </motion.div>
          )}
        </section>

        {/* 2. بيانات المستخدم والاشتراك */}
        <AnimatePresence>
          {foundUser && (
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm shadow-xl">
              
              <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-6">
                <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <UserPlus size={24} className="text-blue-400" />
                </div>
                <div>
                  <h3 className="font-black text-xl text-white">{foundUser.full_name}</h3>
                  <p className="text-sm text-gray-400 font-medium" dir="ltr">{foundUser.email}</p>
                  <button onClick={handleSendReset}
                    className="mt-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white px-3 py-1.5 rounded-lg font-black text-[11px] transition-colors">
                    ابعتلهم لينك استعادة كلمة السر
                  </button>
                  {resetMsg && <p className="mt-2 text-[11px] font-bold text-gray-300">{resetMsg}</p>}
                </div>
                
                {/* حالة الاشتراك الحالية */}
                <div className="mr-auto text-center">
                  {foundUser.subscription?.is_active && foundUser.subscription?.plan_type !== 'free' ? (
                    <div className="bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-xl">
                      <div className="text-xs font-bold text-green-400 mb-1 flex items-center justify-center gap-1">
                        <CheckCircle2 size={12} /> اشتراك نشط
                      </div>
                      <div className="text-[10px] text-gray-400">
                        ينتهي في: {new Date(foundUser.subscription.expires_at).toLocaleDateString('ar-EG')}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-orange-500/10 border border-orange-500/20 px-4 py-2 rounded-xl">
                      <div className="text-xs font-bold text-orange-400 flex items-center justify-center gap-1">
                        <Lock size={12} /> حساب مجاني
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. لوحة التفعيل */}
              <div>
                <h3 className="text-base font-black mb-4 flex items-center gap-2 text-purple-400">
                  <Crown size={18} /> تفعيل خطة جديدة
                </h3>
                
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { id: 'monthly', name: 'شهري', months: 1, icon: Zap },
                    { id: 'quarterly', name: '3 شهور', months: 3, icon: CalendarClock },
                    { id: 'yearly', name: 'سنوي', months: 12, icon: Crown },
                  ].map((plan) => (
                    <button
                      key={plan.id}
                      onClick={() => {
                        setSelectedPlan(plan.id as any);
                        setMonthsToAdd(plan.months);
                      }}
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                        selectedPlan === plan.id 
                          ? 'bg-purple-600/20 border-purple-500 text-purple-300' 
                          : 'bg-black/30 border-white/5 text-gray-400 hover:border-white/20'
                      }`}
                    >
                      <plan.icon size={24} />
                      <span className="font-black text-sm">{plan.name}</span>
                    </button>
                  ))}
                </div>

                <label className="block mb-3 text-sm font-black text-white/80">
                  المبلغ المحوَّل فعلًا بالجنيه المصري (يظهر في إيصال ولي الأمر). سيبه فاضي لو التفعيل مجاني.
                  <input value={amountInput} onChange={(e) => setAmountInput(e.target.value)} inputMode="decimal" dir="ltr" placeholder="مثال: 500" aria-label="المبلغ المحوَّل بالجنيه" className="mt-2 w-full rounded-xl bg-white/10 border border-white/20 p-3 text-white" />
                </label>

                <button
                  onClick={handleActivateSubscription}
                  disabled={isLoading}
                  className="w-full py-4 rounded-2xl font-black text-lg text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-600/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? 'جاري التفعيل...' : 'تفعيل الاشتراك فوراً 🚀'}
                </button>

                {successMsg && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} 
                    className="mt-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-black text-center flex items-center justify-center gap-2">
                    <CheckCircle2 size={20} /> {successMsg}
                  </motion.div>
                )}
              </div>

              {/* 5. 🖥️ أجهزة الحساب */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-black flex items-center gap-2 text-cyan-400">
                    <Monitor size={18} /> أجهزة الحساب
                  </h3>
                  <button onClick={() => loadDevices(foundUser.id)}
                    className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-3 py-2 transition-all">
                    <RefreshCw size={14} /> تحديث
                  </button>
                </div>

                {devicesError && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold flex items-center gap-2">
                    <AlertCircle size={16} /> {devicesError}
                  </div>
                )}

                {!devices && !devicesError && <p className="text-gray-500 text-sm font-bold py-4">جاري تحميل الأجهزة...</p>}

                {devices && (
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-gray-400">
                      الباقة الحالية: {devices.plan === 'monthly' ? 'شهري' : devices.plan === 'quarterly' ? '3 شهور' : devices.plan === 'yearly' ? 'سنوي' : 'مجاني'}
                      {' · '}الحد: {devices.limit} جهاز
                      {' · '}المسجّل: {(devices.devices || []).length}
                    </p>
                    {(devices.devices || []).length === 0 && (
                      <p className="text-gray-500 text-sm font-bold">مفيش أجهزة مسجّلة على الحساب.</p>
                    )}
                    <ul className="space-y-2">
                      {(devices.devices || []).map((d) => (
                        <li key={d.device_id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <b className="text-sm">{d.label || 'جهاز بدون اسم'}</b>
                              {d.primary && <span className="rounded-full bg-green-500/15 px-2 py-0.5 text-[10px] font-black text-green-400">جهاز الحساب</span>}
                            </div>
                            <div className="text-[11px] text-gray-500" dir="ltr">
                              {d.device_id.slice(-8)} · {new Date(d.last_seen).toLocaleDateString('ar-EG')}
                            </div>
                          </div>
                          <button onClick={() => freeAccountDevice(foundUser.id, d.device_id)} disabled={devicesBusy === d.device_id}
                            className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-black text-white/80 disabled:opacity-50">
                            <Unplug size={13} /> {devicesBusy === d.device_id ? '...' : 'افصل'}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

            </motion.section>
          )}
        </AnimatePresence>

        {/* 4. 📡 الإنذار المبكر - استهلاك الباقة المجانية */}
        <section className="mt-8 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm shadow-xl">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-black flex items-center gap-2 text-cyan-400">
              <Gauge size={22} /> الإنذار المبكر - الباقة المجانية
            </h2>
            <button onClick={loadUsage} disabled={usageLoading}
              className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-3 py-2 transition-all disabled:opacity-50">
              <RefreshCw size={14} className={usageLoading ? 'animate-spin' : ''} /> تحديث
            </button>
          </div>

          {usageError && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold flex items-center gap-2">
              <AlertCircle size={16} /> {usageError}
            </div>
          )}

          {!usage && !usageError && (
            <p className="text-gray-500 text-sm font-bold text-center py-6">{usageLoading ? 'جاري التحميل...' : 'لا توجد بيانات بعد'}</p>
          )}

          {usage && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'قاعدة البيانات', used: usage.db_bytes, limit: usage.db_limit, fmt: 'mb' },
                { label: 'التخزين', used: usage.storage_bytes, limit: usage.storage_limit, fmt: 'mb' },
                { label: 'المستخدمون المسجلون', used: usage.auth_users, limit: usage.mau_limit, fmt: 'num' },
                { label: 'الصوتيات المقدَّمة هذا الشهر', used: usage.audio_egress_month_bytes, limit: 5368709120, fmt: 'mb' },
              ].map((g) => {
                const pct = g.limit > 0 ? Math.min(100, (g.used / g.limit) * 100) : 0;
                const tone = pct >= 90 ? { bar: 'bg-red-500', text: 'text-red-400', ring: 'border-red-500/30 bg-red-500/10' }
                  : pct >= 70 ? { bar: 'bg-amber-400', text: 'text-amber-300', ring: 'border-amber-400/30 bg-amber-400/10' }
                  : { bar: 'bg-emerald-500', text: 'text-emerald-400', ring: 'border-white/10 bg-black/30' };
                const shown = g.fmt === 'mb' ? `${(g.used / 1048576).toFixed(1)} / ${(g.limit / 1048576).toFixed(0)} م.ب` : `${g.used} / ${g.limit}`;
                return (
                  <div key={g.label} className={`border rounded-2xl p-4 ${tone.ring}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-black text-white">{g.label}</span>
                      <span className={`text-xs font-bold ${tone.text}`} dir="ltr">{shown}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${tone.bar}`} style={{ width: `${Math.max(2, pct)}%` }} />
                    </div>
                    <div className="mt-1.5 text-left text-[11px] font-bold" dir="ltr">
                      <span className={tone.text}>{pct.toFixed(1)}%</span>
                      {pct >= 90 && <span className="text-red-400"> - تجاوز 90%: تحرك الآن</span>}
                      {pct >= 70 && pct < 90 && <span className="text-amber-300"> - تجاوز 70%: راقب عن قرب</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <p className="mt-4 text-[11px] text-gray-500 font-medium leading-relaxed">
            الحدود: قاعدة 500 م.ب · تخزين 1 ج.ب · 50 ألف مستخدم (باقة Supabase المجانية). عداد الصوتيات يقيس ما يقدمه التطبيق من مقاطع - إنذار مبكر تقريبي للترافيك، وليس فاتورة.
          </p>
        </section>

      </main>
    </div>
  );
}
