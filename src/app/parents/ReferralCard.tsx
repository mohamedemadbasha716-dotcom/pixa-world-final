'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Copy, Check, Users, CalendarPlus } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Summary = { code: string; friends: number; months: number; pending: number; cap: number; remaining: number };

/** Invite card: personal link, how many friends subscribed, and how many free months were earned. */
export default function ReferralCard() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error } = await supabase.rpc('pixa_referral_summary');
      if (active && !error && data) setSummary(data as Summary);
    })();
    return () => { active = false; };
  }, []);

  if (!summary) return null;

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const link = `${origin}/signup?ref=${summary.code}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the link is visible for manual copy */
    }
  };

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
      <h2 className="text-lg font-black mb-5 flex items-center gap-2">
        <Gift size={20} className="text-[#06D6A0]" />
        دعوة الأصدقاء · شهر مجاني
      </h2>

      <div className="p-6 rounded-3xl border backdrop-blur-md"
        style={{ background: 'linear-gradient(135deg, rgba(6,214,160,0.12), rgba(67,97,238,0.08))', borderColor: 'rgba(6,214,160,0.3)' }}>
        <p className="text-sm text-gray-300 font-medium mb-4 leading-relaxed">
          ابعت اللينك لصاحبك. لما يشترك أول مرة وتتفعّل باقته، بيضاف لك نفس مدة باقته مجانًا:
          شهر لشهر، ٣ شهور لـ ٣ شهور، سنة لسنة. المكافأة على أول اشتراك فقط، وبحد أقصى ١٢ شهر مجانًا.
        </p>

        <div className="flex items-center gap-2 p-3 rounded-2xl mb-4" style={{ background: 'rgba(0,0,0,0.25)' }} dir="ltr">
          <code className="flex-1 text-xs md:text-sm text-[#7CF5D0] break-all">{link}</code>
          <button onClick={copy} aria-label="انسخ اللينك"
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-black text-white shrink-0"
            style={{ background: copied ? '#06D6A0' : 'linear-gradient(135deg,#4361EE,#7B2CBF)' }}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'اتنسخ' : 'انسخ'}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl text-center" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <Users size={16} className="mx-auto mb-1 text-[#7CF5D0]" />
            <div className="text-2xl font-black">{summary.friends}</div>
            <div className="text-[11px] text-gray-400 font-bold">صديق اشترك</div>
          </div>
          <div className="p-4 rounded-2xl text-center" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <CalendarPlus size={16} className="mx-auto mb-1 text-[#FFD700]" />
            <div className="text-2xl font-black">{summary.months}</div>
            <div className="text-[11px] text-gray-400 font-bold">شهر مجاني اتكسب</div>
          </div>
        </div>

        <p className="text-[11px] text-gray-400 font-bold mt-4">
          كودك: <span dir="ltr" className="text-gray-200">{summary.code}</span> · فاضل لك {summary.remaining} شهر من أصل {summary.cap}
          {summary.pending > 0 && <> · {summary.pending} صديق مستني تفعيل الاشتراك</>}
        </p>
        <p className="text-[11px] text-gray-500 font-bold mt-2">
          المكافأة بتتفعّل يدويًا بعد مراجعة تحويل الصديق، زي أي اشتراك. مفيش تجديد تلقائي ولا دفع أونلاين.
        </p>
      </div>
    </motion.section>
  );
}
