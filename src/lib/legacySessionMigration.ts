import { supabase } from './supabase';
import { withAuthOperation } from './authCoordination';

// ترحيل جلسة localStorage القديمة (sb-<ref>-auth-token) إلى جلسة الكوكيز، بلا تسجيل دخول
// يدوي طالما رمز التجديد القديم صالح.
// - طيران واحد: وعد وحيد داخل التبويب + قفل Web Locks مشترك مع عمليات الدخول والخروج، وإعادة فحص داخل القفل.
// - جلسة الكوكيز الموجودة تتغلب دائمًا (نمسح القديمة فقط).
// - فشل الترحيل: القديمة تبقى (قابل للاسترجاع) والحالة 'failed' تظهر للمستخدم برسالة وإعادة محاولة.
// التسلسل مع الدخول والخروج: كل عمليات الهوية في lib/auth.ts (signIn/signUp/signOut) وصفحة
// parents تمر من withAuthOperation بنفس القفل الحصري، فلا يتداخل ترحيل مع دخول حساب آخر:
// من يسبق يكمل، ثم الترحيل يرى جلسة قائمة فيتراجع، أو يغلب الدخول الأحدث. مسارات هوية غير
// مارة من هذه الدوال (إن وُجدت خارج الملفات التي راجعتها) غير مغطاة.
// 'manual': المتصفح بلا Web Locks فلا نرحّل تلقائيًا (لا ضمان تسلسل مع الدخول)؛ الجلسة القديمة تبقى
// محفوظة بلا مسح، والمستخدم يُطلب منه تسجيل الدخول بنفسه.
export type MigrationResult = 'none' | 'already' | 'migrated' | 'failed' | 'manual';

export function legacyStorageKey(url = process.env.NEXT_PUBLIC_SUPABASE_URL!): string {
  return `sb-${new URL(url).hostname.split('.')[0]}-auth-token`;
}

async function migrateOnce(): Promise<MigrationResult> {
  try {
    const key = legacyStorageKey();
    const raw = localStorage.getItem(key);
    if (!raw) return 'none';
    const { data } = await supabase.auth.getSession();
    if (data.session) { localStorage.removeItem(key); return 'already'; }
    let legacy: { access_token?: string; refresh_token?: string } | null = null;
    try { legacy = JSON.parse(raw); } catch { legacy = null; }
    if (!legacy?.access_token || !legacy?.refresh_token) { localStorage.removeItem(key); return 'none'; }
    const { error } = await supabase.auth.setSession({ access_token: legacy.access_token, refresh_token: legacy.refresh_token });
    if (error) return 'failed';
    localStorage.removeItem(key);
    return 'migrated';
  } catch {
    return 'failed';
  }
}

let inflight: Promise<MigrationResult> | null = null;

export function migrateLegacySession(): Promise<MigrationResult> {
  if (typeof localStorage === 'undefined') return Promise.resolve('none');
  if (inflight) return inflight;
  const locks = typeof navigator !== 'undefined' ? (navigator as any).locks : undefined;
  if (!locks?.request) {
    // لا ترحيل بلا تسلسل: نترك البيانات كما هي ونطلب دخولًا يدويًا فقط إن وُجدت جلسة قديمة
    return Promise.resolve(localStorage.getItem(legacyStorageKey()) ? 'manual' : 'none');
  }
  const run = (): Promise<MigrationResult> => withAuthOperation(migrateOnce).catch(() => 'failed' as MigrationResult);
  inflight = run().finally(() => { inflight = null; });
  return inflight;
}
