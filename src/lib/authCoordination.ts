// كل عملية تغيّر هوية الجلسة (دخول، تسجيل، خروج، ترحيل الجلسة القديمة) تمر من هذا القفل
// الحصري المشترك بين التبويبات (Web Locks). بذلك لا تتداخل عمليتان: الترحيل يفحص وجود جلسة
// داخل القفل، ومن يدخل بعده يغلب. بدون Web Locks (متصفح قديم) تعمل العملية مباشرة.
export const AUTH_LOCK = 'pixa-auth-operation';

export async function withAuthOperation<T>(fn: () => Promise<T>): Promise<T> {
  const locks = typeof navigator !== 'undefined' ? (navigator as any).locks : undefined;
  if (!locks?.request) return fn();
  return locks.request(AUTH_LOCK, fn) as Promise<T>;
}
