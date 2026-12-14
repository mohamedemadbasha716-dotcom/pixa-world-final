/**
 * Egypt prices. Full prices 99 / 249 / 799 (owner decision, 14 Dec 2026). The first 100
 * subscribers keep the launch prices 50 / 135 / 500 as founders; when the hundredth one is
 * activated, set NEXT_PUBLIC_PIXA_FOUNDER_PRICES=off in Vercel and redeploy.
 * amountMinor is always what the parent actually pays today.
 */
export const FOUNDER_PRICING = process.env.NEXT_PUBLIC_PIXA_FOUNDER_PRICES !== 'off';
export const FOUNDER_SEATS = 100;
const plan = (id, founderMinor, fullMinor, months, label) => Object.freeze({ id, currency: 'EGP', amountMinor: FOUNDER_PRICING ? founderMinor : fullMinor, fullMinor, founderMinor, months, label });
export const EGYPT_PLANS = Object.freeze({
 monthly: plan('monthly', 5000, 9900, 1, 'شهر واحد'),
 quarterly: plan('quarterly', 13500, 24900, 3, '٣ شهور'),
 yearly: plan('yearly', 50000, 79900, 12, 'سنة كاملة'),
});
export function egyptPlan(id){if(typeof id!=='string'||!Object.hasOwn(EGYPT_PLANS,id))throw Error('invalid_plan');return EGYPT_PLANS[id]}

/** Extra devices each paid plan opens on, besides the account's own device (owner decision, 13 Dec). */
export const PLAN_EXTRA_DEVICES = Object.freeze({ free: 0, monthly: 1, quarterly: 2, yearly: 3 });

/** واحدة لكل الأسطح اللي بتعرض الباقة، عشان الكلام عن الأجهزة يبقى واحد في كل مكان. */
export function planDevicesText(id){
  switch(id){
    case 'free': return 'جهازك الأساسي فقط';
    case 'monthly': return 'جهازك الأساسي + جهاز إضافي واحد';
    case 'quarterly': return 'جهازك الأساسي + جهازين إضافيين';
    case 'yearly': return 'جهازك الأساسي + ٣ أجهزة إضافية';
    default: return '';
  }
}
/** Calendar-month duration, clamped at month-end, with a server-provided base time. */
export function expiresAfterPlan(base,id){const plan=egyptPlan(id),date=new Date(base);if(!Number.isFinite(date.valueOf()))throw Error('invalid_time');const day=date.getUTCDate();date.setUTCDate(1);date.setUTCMonth(date.getUTCMonth()+plan.months);const last=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate();date.setUTCDate(Math.min(day,last));return date.toISOString()}
