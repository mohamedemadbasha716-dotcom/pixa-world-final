// src/lib/englishPlayerData.ts

import { currentAccountId, isPlatformOwner, activeSubscription } from './accountAccess';
import { supabase } from './supabase';
import { getLessonProgress } from './playerData';

export const TOTAL_ENGLISH_MAPS = 5;

// المعالم لكل خريطة إنجليزية
export const ENGLISH_MAP_1_LESSONS = [
  'big-ben', 'london-eye', 'london-bridge', 'buckingham-palace', 'hyde-park', 'london-zoo'
];
export const ENGLISH_MAP_2_LESSONS = [
  'oxford-school', 'leo-cozy-home', 'toy-shop', 'borough-market', 'greenwich-clock', 'royal-castle'
];
export const ENGLISH_MAP_3_LESSONS = [
  'animal-kingdom', 'body-parts', 'feelings-cave', 'weather-mountain', 'seasons-forest', 'robin-hood-test'
];
export const ENGLISH_MAP_4_LESSONS = [
  'oxford-street', 'red-bus', 'harrods-shopping', 'weekly-calendar', 'action-park', 'thames-test'
];
export const ENGLISH_MAP_5_LESSONS = [
  'jobs-tower', 'world-map', 'question-palace', 'conversation-hall', 'present-continuous', 'a1-certificate'
];

export const ENGLISH_LESSON_ORDER = [
  ...ENGLISH_MAP_1_LESSONS,
  ...ENGLISH_MAP_2_LESSONS,
  ...ENGLISH_MAP_3_LESSONS,
  ...ENGLISH_MAP_4_LESSONS,
  ...ENGLISH_MAP_5_LESSONS,
];

export type EnglishLessonProgress = {
  lesson_id: string;
  completed: boolean;
  stars: number;
  score: number;
};

// دوال وهمية مؤقتة (Mock Functions) عشان نشغل الصفحة لحد ما نربطها بـ Supabase
export async function getEnglishPlayer() {
  if (typeof window !== 'undefined') {
    const name = localStorage.getItem('englishHeroName');
    const type = localStorage.getItem('englishHeroType');
    if (name && type) return { hero_name: name, hero_type: type };
  }
  return null;
}

export async function saveEnglishPlayer(name: string, type: string) {
  localStorage.setItem('englishHeroName', name);
  localStorage.setItem('englishHeroType', type);
  return { hero_name: name, hero_type: type };
}

// محطات الخريطة الست تحوّل إلى درسين فعليين فقط (london-phonics ثم london-numbers).
// التقدم الحقيقي من صفوف lesson_progress الخاصة بالحساب يُقرأ للمحطتين 1 و2 فقط.
// المحطات 3 إلى 6 أماكن مؤقتة لا درس لها: لا تقدم ولا إكمال لها (لا نخترع إكمالًا).
const STATION_TO_REAL_LESSON: Record<string, string> = {
  'big-ben': 'london-phonics',
  'london-eye': 'london-numbers',
};

export async function getAllEnglishProgress(): Promise<EnglishLessonProgress[]> {
  const out: EnglishLessonProgress[] = [];
  for (const [station, real] of Object.entries(STATION_TO_REAL_LESSON)) {
    const p = await getLessonProgress(real);
    if (p) out.push({ lesson_id: station, completed: !!p.completed, stars: p.stars ?? 0, score: 0 });
  }
  return out;
}

export async function isEnglishMapCompleted(mapNumber: number) {
  return false;
}

// حالة الخطة الحقيقية: المالك يفتح كل شيء، المشترك الفعّال بتسلسل، وغير ذلك أول درس فقط.
// (كانت قيمة تجريبية مفتوحة للجميع.) فشل القراءة = أقل صلاحية، لا أكثر.
export async function getUserPlanStatus() {
  try {
    const userId = await currentAccountId();
    if (!userId) return { isPremium: false, isSuperAdmin: false, isLoggedIn: false };
    const owner = await isPlatformOwner();
    if (owner) return { isPremium: true, isSuperAdmin: true, isLoggedIn: true };
    // أي صف اشتراك صالح يكفي (نفس منطق خريطة الألماني، وقاعدة القاعدة pixa_sub_active)، لا آخر صف فقط
    const { data } = await supabase.from('subscriptions').select('*').eq('user_id', userId).eq('is_active', true);
    return { isPremium: (data || []).some(row => activeSubscription(row as any)), isSuperAdmin: false, isLoggedIn: true };
  } catch {
    return { isPremium: false, isSuperAdmin: false, isLoggedIn: false };
  }
}
