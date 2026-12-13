'use client';
import { useState } from 'react';
import { Monitor, Smartphone, ShieldCheck, Unplug, ArrowLeftRight, Loader2 } from 'lucide-react';
import { planDevicesText } from '@/lib/billing/egyptPlans.mjs';
import { freeDevice, swapToThisDevice, notifyDevicesChanged, type AccountDevice, type DeviceState, type PlanId } from '@/lib/devices';

const PLAN_NAMES: Record<string, string> = { free: 'المجاني', monthly: 'الشهري', quarterly: '٣ شهور', yearly: 'السنوي' };

function deviceName(d: AccountDevice): string {
  return (d.label && d.label.trim()) || 'جهاز بدون اسم';
}

function lastSeen(d: AccountDevice): string {
  const t = Date.parse(d.last_seen);
  if (!Number.isFinite(t)) return '';
  return new Date(t).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
}

// قائمة أجهزة الحساب: تُستخدم في صفحة الأجهزة وفي شاشة المنع، بنفس الشكل والكلام.
export default function DevicesPanel({ state, currentId, mode, onChanged, showReason = true }: {
  state: DeviceState;
  currentId: string;
  mode: 'manage' | 'blocked';
  onChanged: () => void;
  /** false when the page around it already explains why the device is blocked. */
  showReason?: boolean;
}) {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState('');
  const plan = (state.plan || 'free') as PlanId;
  const allowance = planDevicesText(plan);

  const run = async (key: string, action: () => Promise<boolean>) => {
    setBusy(key);
    setError('');
    const ok = await action();
    setBusy(null);
    if (!ok) { setError('مش قادر أنفّذ الطلب دلوقتي. جرّب تاني بعد لحظة.'); return; }
    notifyDevicesChanged();
    onChanged();
  };

  const handleFree = (d: AccountDevice) => run('free:' + d.device_id, async () => (await freeDevice(d.device_id)) !== null);
  const handleSwap = (d: AccountDevice) => run('swap:' + d.device_id, async () => (await swapToThisDevice(d.device_id)) !== null);

  return (
    <div className="space-y-4">
      {mode === 'manage' && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 leading-8">
          {plan === 'free' ? (
            <>حسابك <b>المجاني</b> بيفتح على <b>{allowance}</b>. اشترك في أي باقة لو عايز تفتحه على أكتر من جهاز.</>
          ) : (
            <>باقتك <b>{PLAN_NAMES[plan] || plan}</b> بتفتح على <b>{allowance}</b>.</>
          )}
        </div>
      )}

      {/* الجهاز الممنوع: يقول السبب اللي يخص باقته هو، ويوري الطريق: يستبدل جهاز قديم، أو يرقّي الباقة. */}
      {mode === 'blocked' && showReason && (
        <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 leading-8 text-amber-100">
          {plan === 'free' ? (
            <>
              حسابك <b>المجاني</b> بيفتح على <b>{allowance}</b>، والجهاز ده مش هو جهازك المسجّل. تقدر تستبدل جهازك المسجّل بالجهاز ده من تحت،
              أو تفتح حسابك على أكتر من جهاز بباقة مدفوعة:{' '}
              <a href="/plans" className="font-black underline">الباقات والأسعار</a>.
            </>
          ) : (
            <>
              باقتك <b>{PLAN_NAMES[plan] || plan}</b> بتفتح على <b>{allowance}</b>، وكل الأماكن مشغولة. افصل جهاز قديم من تحت أو استبدله بالجهاز ده،
              أو <a href="/plans" className="font-black underline">ارفع باقتك</a> عشان تفتح على أجهزة أكتر.
            </>
          )}
        </div>
      )}

      <ul className="space-y-3">
        {state.devices.map((d) => {
          const isCurrent = d.device_id === currentId;
          const Icon = /آيفون|أندرويد/.test(d.label || '') ? Smartphone : Monitor;
          return (
            <li key={d.device_id} className={`rounded-2xl border p-4 ${isCurrent ? 'border-purple-400/50 bg-purple-500/10' : 'border-white/10 bg-black/30'}`}>
              <div className="flex items-start gap-3">
                <Icon size={20} className="mt-1 shrink-0 text-purple-300" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <b className="text-sm">{deviceName(d)}</b>
                    {d.primary && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-black text-emerald-300">
                        <ShieldCheck size={11} /> جهازك الأساسي
                      </span>
                    )}
                    {isCurrent && (
                      <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-[10px] font-black text-purple-200">الجهاز الحالي</span>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] text-white/50">
                    {lastSeen(d) && <>آخر فتح: {lastSeen(d)}</>}
                    {d.device_id && <span dir="ltr" className="mx-2 text-white/30">·</span>}
                    {d.device_id && <span dir="ltr" className="text-white/30">{d.device_id.slice(-6)}</span>}
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2">
                  {mode === 'blocked' && !isCurrent && (
                    <button
                      onClick={() => handleSwap(d)}
                      disabled={busy !== null}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-3 py-2 text-[11px] font-black text-white disabled:opacity-50"
                    >
                      {busy === 'swap:' + d.device_id ? <Loader2 size={13} className="animate-spin" /> : <ArrowLeftRight size={13} />}
                      استخدم الجهاز ده بدل ده
                    </button>
                  )}
                  {!isCurrent && (
                    <button
                      onClick={() => handleFree(d)}
                      disabled={busy !== null}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-black text-white/80 disabled:opacity-50"
                    >
                      {busy === 'free:' + d.device_id ? <Loader2 size={13} className="animate-spin" /> : <Unplug size={13} />}
                      افصل الجهاز
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {state.devices.length === 0 && (
        <p className="rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white/60">مفيش أجهزة مسجّلة على الحساب لسه.</p>
      )}

      {error && <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm font-bold text-red-300">{error}</p>}
    </div>
  );
}
