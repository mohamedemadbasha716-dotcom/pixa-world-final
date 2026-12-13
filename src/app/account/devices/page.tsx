'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { registerThisDevice, type DeviceState } from '@/lib/devices';
import { getDeviceId } from '@/lib/deviceIdentity';
import DevicesPanel from '@/components/DevicesPanel';

// صفحة أجهزة الحساب: ولي الأمر يشوف الأجهزة المسجّلة ويفصل اللي مش محتاجه.
export default function AccountDevicesPage() {
  const [state, setState] = useState<DeviceState | null>(null);
  const [deviceId, setDeviceId] = useState('');

  const load = useCallback(async () => {
    const id = getDeviceId();
    // نسجّل الجهاز الحالي هنا كمان: الصفحة دي هي اللي بيفتحها الجهاز الممنوع،
    // فمحتاجة تعرف إن الجهاز الحالي مش مسموح وتعرض الاستبدال مش الفصل بس.
    const next = await registerThisDevice();
    setDeviceId(id);
    setState(next);
  }, []);

  useEffect(() => {
    load();
    const onChanged = () => load();
    window.addEventListener('pixa:device-changed', onChanged);
    return () => window.removeEventListener('pixa:device-changed', onChanged);
  }, [load]);

  return (
    <main dir="rtl" className="min-h-screen bg-[#1a1034] text-white p-6">
      <section className="mx-auto max-w-xl space-y-6">
        <div className="space-y-2">
          <Link href="/parents" className="text-sm underline text-purple-200">لوحة ولي الأمر</Link>
          <h1 className="text-3xl font-black">أجهزة الحساب</h1>
          <p className="leading-8 text-white/70">
            كل جهاز بتفتح عليه المنصة بيتسجّل هنا. تقدر تفصل أي جهاز مش بتستخدمه، والمكان اللي يتفضّى يبقى متاح لجهاز تاني.
          </p>
        </div>

        {!state && <p className="text-white/60">جارٍ تحميل الأجهزة…</p>}

        {state?.failed && (
          <p className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 leading-7 text-amber-200">
            تعذّر تحميل قائمة الأجهزة دلوقتي. جرّب تحديث الصفحة بعد لحظة.
          </p>
        )}

        {state && !state.failed && !state.signedIn && (
          <p className="rounded-2xl border border-white/10 bg-white/5 p-4 leading-8">
            سجّل الدخول الأول عشان تشوف أجهزة حسابك. <Link href="/login" className="underline">تسجيل الدخول</Link>
          </p>
        )}

        {state && !state.failed && state.signedIn && (
          <>
            {!state.allowed && (
              <p className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 leading-7 text-amber-200">
                الجهاز اللي إنت عليه دلوقتي مش مسموح بيه. افصل جهاز قديم من تحت أو استبدله بالجهاز ده.
              </p>
            )}
            <DevicesPanel state={state} currentId={deviceId} mode={state.allowed ? 'manage' : 'blocked'} onChanged={load} />
          </>
        )}

        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/plans" className="underline text-purple-200">الباقات والأسعار</Link>
          <Link href="/" className="underline text-purple-200">الرئيسية</Link>
        </div>
      </section>
    </main>
  );
}
