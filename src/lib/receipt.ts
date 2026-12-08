import { supabase } from './supabase';
import { currentAccountId, activeSubscription } from './accountAccess';
import { EGYPT_PLANS } from './billing/egyptPlans.mjs';

/** The amount printed is the one recorded on the row at activation. A row with no recorded amount prints none. The plan price table is never used for the receipt. */
export const SHOW_RECEIPT_AMOUNT = true;

export type ReceiptRow = { id: string; plan_type: 'monthly' | 'quarterly' | 'yearly'; is_active: boolean; started_at: string; expires_at: string | null; created_at?: string; amount_paid_egp?: number | string | null };
const PAID = ['monthly', 'quarterly', 'yearly'];

export async function loadReceipts(): Promise<ReceiptRow[] | null> {
  const userId = await currentAccountId();
  if (!userId) return null;
  const { data, error } = await supabase.from('subscriptions').select('id,plan_type,is_active,started_at,expires_at,created_at,amount_paid_egp').eq('user_id', userId).order('created_at', { ascending: false }).limit(20);
  if (error || !data) return [];
  return (data as ReceiptRow[]).filter(r => PAID.includes(r.plan_type) && r.started_at);
}

export function currentReceipt(rows: ReceiptRow[]): ReceiptRow | null {
  return rows.find(r => activeSubscription(r)) || null;
}

export function planLabel(plan: string) { return (EGYPT_PLANS as any)[plan]?.label || plan; }
export function recordedAmount(r: ReceiptRow): { amount: string; currency: string } | null {
  if (r.amount_paid_egp === null || r.amount_paid_egp === undefined || r.amount_paid_egp === '') return null;
  const n = Number(r.amount_paid_egp);
  if (!Number.isFinite(n) || n <= 0) return null;
  return { amount: Number.isInteger(n) ? String(n) : n.toFixed(2), currency: 'جنيه مصري' };
}
export function fmtDate(iso: string | null) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('ar-EG', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'long', year: 'numeric' });
}
/** True when access runs longer than the plan alone explains (early renewal stacking or referral months). */
export function hasExtraTime(r: ReceiptRow): boolean {
  if (!r.expires_at) return false;
  const months = (EGYPT_PLANS as any)[r.plan_type]?.months || 0;
  const days = (Date.parse(r.expires_at) - Date.parse(r.started_at)) / 86400000;
  return days > months * 31 + 2;
}

const SEEN_KEY = 'pixa_receipt_seen';
export function seenIds(): string[] { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch { return []; } }
export function markSeen(id: string) { try { const s = new Set(seenIds()); s.add(id); localStorage.setItem(SEEN_KEY, JSON.stringify([...s].slice(-30))); } catch { /* ignore */ } }
