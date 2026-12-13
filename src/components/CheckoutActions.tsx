'use client';
import { useEffect, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { WALLET_NUMBER, whatsappLink } from '@/lib/contact';
import WhatsAppIcon from './WhatsAppIcon';

/** "انسخ الرقم" — one tap instead of typing the wallet number by hand. */
export function CopyWalletButton() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(WALLET_NUMBER);
    } catch {
      // Older browsers: select a temporary field and copy.
      const t = document.createElement('textarea');
      t.value = WALLET_NUMBER;
      document.body.appendChild(t);
      t.select();
      try { document.execCommand('copy'); } catch { /* nothing else to try */ }
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }
  return (
    <button type="button" onClick={copy}
      className="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 px-4 min-h-[44px] font-black transition-colors">
      {copied ? <Check size={18} /> : <Copy size={18} />}
      {copied ? 'اتنسخ' : 'انسخ الرقم'}
    </button>
  );
}

/** Opens WhatsApp with the plan, amount and the account email already written. */
export function SendReceiptButton({ planLabel, amountText }: { planLabel?: string; amountText?: string }) {
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user && !data.user.is_anonymous) setEmail(data.user.email ?? null);
    }).catch(() => {});
  }, []);
  const lines = [
    'السلام عليكم، حوّلت اشتراك Pixa World وده الإيصال.',
    planLabel ? `الباقة: ${planLabel}${amountText ? ` (${amountText})` : ''}` : '',
    email ? `إيميل الحساب: ${email}` : 'إيميل الحساب: ',
  ].filter(Boolean);
  return (
    <a href={whatsappLink(lines.join('\n'))} target="_blank" rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-[#0b3d1f] font-black text-lg min-h-[52px] px-5 shadow-lg shadow-[#25D366]/30">
      <WhatsAppIcon size={24} />
      ابعت الإيصال على واتساب
    </a>
  );
}
