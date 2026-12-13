/** Egypt prices authorized Nov25. Product coverage is deliberately not implied here. */
export const EGYPT_PLANS = Object.freeze({
 monthly: Object.freeze({id:'monthly',currency:'EGP',amountMinor:5000,months:1,label:'شهر واحد'}),
 quarterly: Object.freeze({id:'quarterly',currency:'EGP',amountMinor:13500,months:3,label:'٣ شهور'}),
 yearly: Object.freeze({id:'yearly',currency:'EGP',amountMinor:50000,months:12,label:'سنة كاملة'}),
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
