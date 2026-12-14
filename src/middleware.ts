import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { lessonIdForRoute } from '@/lib/lessonRouteMap';
import { isLessonGroupRoute } from '@/lib/lessonRouteGroups';

// الجلسة تعيش في كوكيز @supabase/ssr ويجددها هذا الـ middleware (النمط الموثّق من Supabase).
// المطابقة تحت بصيغة Next الفعلية (مختبرة بمُجمِّع Next نفسه): بادئات /german- و /spanish-
// ومساري الإنجليزي القديم فقط. لا /api ولا /english-entry ولا /english-adventure ولا خرائط ولا login.
// الصفحات العامة تحت البادئة (/spanish-character-and-map) تعبر بلا قرار.
// يفشل مغلقًا: درس غير معروف أو خطأ قاعدة = منع بلا حلقات.
// الحد: هذا يمنع تسليم صفحة الدرس فقط؛ ملفات JS الثابتة وبيانات الأسئلة فيها تبقى عامة.
export const config = {
  matcher: ['/trial/:path*', '/api/trial/:path*', '/(german-.*)', '/(spanish-.*)', '/english-phonics-lesson', '/english-numbers-lesson'],
};

// كل رد من البوابة (سماح/تحويل/منع) خاص وغير مخزَّن: صفحات الدروس الساكنة تُخزَّن عامًا
// افتراضيًا (s-maxage)، وهذا يمنع تقديم صفحة مسموحة لحساب إلى حساب آخر من كاش مشترك.
const NO_STORE = 'private, no-store, max-age=0';
function noStore<T extends Response>(res: T): T {
  res.headers.set('Cache-Control', NO_STORE);
  res.headers.append('Vary', 'Cookie');
  res.headers.append('Vary', 'Authorization');
  return res;
}

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if(path.startsWith('/api/trial'))return NextResponse.json({error:'trial_closed'},{status:410,headers:{'Cache-Control':'private, no-store'}});
  if(path==='/trial'||path.startsWith('/trial/'))return NextResponse.redirect(new URL('/books',req.url));
  const lesson = lessonIdForRoute(path);
  if (!lesson) {
    return isLessonGroupRoute(path) ? noStore(NextResponse.redirect(new URL('/', req.url))) : NextResponse.next();
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return noStore(NextResponse.redirect(new URL('/', req.url)));

  let response = NextResponse.next({ request: req });
  let cacheHeaders: Record<string, string> = {};
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll(cookies, headers) {
        cookies.forEach(({ name, value }) => req.cookies.set(name, value));
        response = NextResponse.next({ request: req });
        cookies.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        cacheHeaders = headers ?? {};
        Object.entries(cacheHeaders).forEach(([k, v]) => response.headers.set(k, v));
      },
    },
  });
  const redirect = (to: string) => {
    const r = NextResponse.redirect(new URL(to, req.url));
    response.cookies.getAll().forEach(c => r.cookies.set(c));
    Object.entries(cacheHeaders).forEach(([k, v]) => r.headers.set(k, v));
    return noStore(r);
  };

  // يجدد الرمز عند الحاجة ويتحقق من التوقيع (getClaims)، ثم getUser كفحص إضافي لجلسة أُنهيت.
  // لا نَعِد بإلغاء فوري لرمز وصول صدر سابقًا: توثيق Supabase يقول إنه يبقى صالحًا حتى انتهائه،
  // وسلوك getUser بعد الخروج غير مؤكد على هذا المشروع. الأثر محصور في تسليم صفحة الدرس.
  let hasSession = false;
  try {
    const { data } = await supabase.auth.getClaims();
    if (data?.claims) {
      const { data: u, error } = await supabase.auth.getUser();
      if (error || !u.user) await supabase.auth.signOut({ scope: 'local' }); // يمسح الكوكيز عبر setAll
      else hasSession = !u.user.is_anonymous && !!u.user.email_confirmed_at; // مجهول/غير مؤكد = ضيف
    }
  } catch { hasSession = false; }

  // بوابة الدرس + بوابة الجهاز في نداء واحد يرجّع السبب: 'ok' أو 'locked' أو 'device'.
  // معرّف الجهاز ييجي من الكوكي اللي يكتبه التطبيق عند أول تحميل؛ أول زيارة لجهاز
  // جديد توصل بلا كوكي فيُترك القرار لباقي الفحص.
  const deviceCookie = req.cookies.get('pixa_device')?.value;
  const device = deviceCookie ? decodeURIComponent(deviceCookie) : null;
  let verdict = 'unknown';
  try {
    // طفل غير الأساسي على الجهاز ده (ميزة الأطفال): نتحقق من تسلسل دروسه هو
    const childId = process.env.PIXA_CHILD_PROFILES === 'on' ? req.cookies.get('pixa_child')?.value : undefined;
    const childArg = childId && /^[0-9a-f-]{36}$/i.test(childId) ? { p_child: childId } : {};
    const { data, error } = await supabase.rpc('pixa_lesson_access', { p_lesson: lesson, p_device: device, ...childArg });
    if (!error && typeof data === 'string') verdict = data;
  } catch { /* غير مؤكد */ }

  if (verdict === 'ok') return noStore(response);
  // جهاز فوق حد الباقة: يروح يشوف أجهزته ويفصل واحد بدل ما يتحوّل لصفحة شراء.
  if (verdict === 'device') return redirect('/account/devices');
  // بلا جلسة كوكيز ومحجوب: قد يكون مستخدمًا قديمًا لم تُرحَّل جلسته بعد. تحويل واحد فقط.
  if (!hasSession && !req.nextUrl.searchParams.has('migrated')) {
    return redirect(`/session-migrate?next=${encodeURIComponent(path)}`);
  }
  if (verdict !== 'locked') return redirect('/');
  const lang = path.startsWith('/german-') ? 'de' : path.startsWith('/spanish-') ? 'es' : path.startsWith('/english-') ? 'en' : '';
  return redirect('/plans?from=locked' + (lang ? '&language=' + lang : ''));
}
