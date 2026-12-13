'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldAlert } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { lessonIdForRoute } from '@/lib/lessonRouteMap';
import { isLessonGroupRoute } from '@/lib/lessonRouteGroups';
import { registerThisDevice, type DeviceState } from '@/lib/devices';
import { getDeviceId } from '@/lib/deviceIdentity';
import { planDevicesText } from '@/lib/billing/egyptPlans.mjs';
import DevicesPanel from './DevicesPanel';

// بوابة الأجهزة: كل حساب مدفوع بيفتح على عدد أجهزة محدود حسب باقته.
// الفحص نفسه في قاعدة البيانات (pixa_device_register)، وهنا بس العرض والمنع.
// الجهاز اللي المستخدم واقف عليه ما بيتطردش أبدًا: بيشوف الشاشة دي ويقدر يفصل جهاز
// قديم أو يستبدله بنفسه، من غير ما حد تاني يتقفل من غير ما يعرف.
export default function DeviceGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<DeviceState | null>(null);
  const [deviceId, setDeviceId] = useState('');
  const stateRef = useRef<DeviceState | null>(null);
  const genRef = useRef(0);

  const check = useCallback(async () => {
    const gen = ++genRef.current;
    const id = getDeviceId();
    const next = await registerThisDevice();
    if (gen !== genRef.current) return;
    setDeviceId(id);
    stateRef.current = next;
    setState(next);
  }, []);

  useEffect(() => {
    check();
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') check();
    });
    const onChanged = () => check();
    window.addEventListener('pixa:device-changed', onChanged);
    return () => { sub.subscription.unsubscribe(); window.removeEventListener('pixa:device-changed', onChanged); };
  }, [check]);

  // جهاز كان ممنوع ورجع لصفحة درس: نفحص تاني، فقد يكون فصل جهازًا أو غيّر باقته.
  useEffect(() => {
    if (stateRef.current && stateRef.current.signedIn && !stateRef.current.allowed) check();
  }, [pathname, check]);

  const isLessonRoute = lessonIdForRoute(pathname) !== null || isLessonGroupRoute(pathname);
  const blocked = isLessonRoute && !!state && state.signedIn && !state.allowed;

  if (!blocked) return <>{children}</>;

  const plan = state?.plan || 'free';
  const allowance = planDevicesText(plan);
  const planName = plan === 'monthly' ? 'الشهري' : plan === 'quarterly' ? '٣ شهور' : plan === 'yearly' ? 'السنوي' : 'المجاني';

  return (
    <main dir="rtl" className="min-h-screen bg-[#1a1034] text-white p-6 grid place-items-center">
      <section className="w-full max-w-xl space-y-6">
        <div className="text-center space-y-3">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300">
            <ShieldAlert size={28} />
          </div>
          <h1 className="text-2xl font-black">الجهاز ده مش مسموح بيه على الحساب</h1>
          <p className="leading-8 text-white/70">
            {plan === 'free'
              ? <>حسابك <b className="text-white">المجاني</b> بيفتح على <b className="text-white">{allowance}</b>، والجهاز ده مش هو جهازك المسجّل.</>
              : <>باقتك <b className="text-white">{planName}</b> بتفتح على <b className="text-white">{allowance}</b>، وكل الأماكن مشغولة بأجهزة تانية.</>}
          </p>
          <p className="text-sm leading-7 text-white/50">
            مش هنقفل الجهاز اللي إنت عليه دلوقتي. اختار جهاز قديم من تحت وافصله، أو استبدله بالجهاز ده.
          </p>
        </div>

        {state && (
          <DevicesPanel state={state} currentId={deviceId} mode="blocked" showReason={false} onChanged={check} />
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
          <Link href="/account/devices" className="rounded-xl bg-white/10 px-4 py-2 font-black underline">إدارة أجهزة الحساب</Link>
          <Link href="/plans" className="rounded-xl bg-white/10 px-4 py-2 font-black underline">ترقية الباقة</Link>
          <Link href="/parents" className="rounded-xl bg-white/10 px-4 py-2 font-black underline">لوحة ولي الأمر</Link>
        </div>
      </section>
    </main>
  );
}
