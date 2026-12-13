// هوية الجهاز: معرّف ثابت لكل متصفح، يتخزّن محليًا ويُكرَّر في كوكي حتى يقرأه الخادم.
// نفس مفتاح localStorage القديم (device_id) حتى لا يتحوّل أي حساب حالي إلى "جهاز جديد".
const STORAGE_KEY = 'device_id';
export const DEVICE_COOKIE = 'pixa_device';
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

function makeDeviceId(): string {
  const rand = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  return 'device_' + rand + Date.now().toString(36);
}

// معرّف الجهاز الحالي، ويُنشأ عند أول زيارة. الكوكي غير httpOnly بالتصميم:
// نفس نمط جلسة Supabase، والمتصفح هو من يحتاجه لإرساله مع صفحات الدروس.
export function getDeviceId(): string {
  if (typeof window === 'undefined') return '';
  let id = '';
  try { id = window.localStorage.getItem(STORAGE_KEY) || ''; } catch { /* تخزين مقفول */ }
  if (!id) {
    id = makeDeviceId();
    try { window.localStorage.setItem(STORAGE_KEY, id); } catch { /* تخزين مقفول */ }
  }
  try {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${DEVICE_COOKIE}=${encodeURIComponent(id)}; path=/; max-age=${ONE_YEAR_SECONDS}; SameSite=Lax${secure}`;
  } catch { /* كوكيز مقفولة */ }
  return id;
}

// اسم مختصر يظهر في قائمة الأجهزة بدل المعرّف الخام.
export function getDeviceLabel(): string {
  if (typeof navigator === 'undefined') return '';
  const ua = navigator.userAgent || '';
  const os = /iPhone|iPad|iPod/.test(ua) ? 'آيفون / آيباد'
    : /Android/.test(ua) ? 'أندرويد'
    : /Windows/.test(ua) ? 'ويندوز'
    : /Mac OS X/.test(ua) ? 'ماك'
    : /Linux/.test(ua) ? 'لينكس' : '';
  const browser = /Edg\//.test(ua) ? 'Edge'
    : /Chrome\//.test(ua) ? 'Chrome'
    : /Firefox\//.test(ua) ? 'Firefox'
    : /Safari\//.test(ua) ? 'Safari' : '';
  const name = [os, browser].filter(Boolean).join(' · ');
  return name.slice(0, 60);
}
