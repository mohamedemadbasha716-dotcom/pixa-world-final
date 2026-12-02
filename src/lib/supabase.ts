import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// نفس اسم التصدير القديم حتى لا يتغير أي مستورد. الجلسة الآن في كوكيز (@supabase/ssr)
// بدل localStorage، فيراها الخادم نفسه بلا نسخة مرآة. الكوكيز غير httpOnly بتصميم Supabase
// (المتصفح يحتاج رمز التجديد)، فسطح XSS مماثل لـ localStorage.
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);
