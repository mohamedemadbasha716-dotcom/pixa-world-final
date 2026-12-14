import { normalizeProgressRows } from './lessonAliases';
import { supabase } from './supabase';
import { activeSubscription } from './accountAccess';
import lessonIndex from './adventure/lessonIndex.json';

export interface LanguageStats {
  langCode: string;
  kind?: 'adventure';
  langNameAr: string;
  langFlag: string;
  langColor: string;
  totalLessons: number;
  completedLessons: number;
  totalStars: number;
  earnedStars: number;
  progressPercent: number;
  lastLessonName: string;
  lastActivity: string | null;
}

export interface ParentDashboardData {
  isLoggedIn: boolean;
  parentEmail: string | null;
  playerName: string;
  playerType: string;
  totalPoints: number;
  totalStars: number;
  totalCompletedLessons: number;
  streakDays: number;
  languages: LanguageStats[];
  /** Share of stars earned in completed lessons (0-100), or null until there is enough real data. */
  accuracy: number | null;
  /** Completed lessons still needed before accuracy is shown. */
  accuracyNeeds: number;
  weeklyActivity: { day: string; lessons: number }[];
  subscription: {
    planType: string;
    isActive: boolean;
    daysRemaining: number | null;
    expiresAt: string | null;
  };
}

const GERMAN_LESSON_IDS = [
  'hamburg', 'cologne', 'center', 'berlin', 'lake', 'neuschwanstein',
  'heidelberg-school', 'karl-house', 'toys-island', 'munich-market', 'clock-tower', 'adventurer-castle',
  'zeil-street', 'senckenberg-museum', 'charite-hospital', 'allianz-arena', 'palmengarten', 'main-tower',
  'berlin-hauptbahnhof', 'brandenburg-gate-2', 'kudamm-street', 'museum-island', 'embassy-district', 'fernsehturm',
  'heidelberg-uni', 'anna-amalia-library', 'goethe-house', 'semperoper', 'christmas-market', 'goethe-institut',
];

const SPANISH_LESSON_IDS = [
  'es-muniellos-alphabet', 'es-covadonga-numbers', 'es-catedrales-colors', 'es-horreo-family',
  'es-ribera-fruits', 'es-somiedo-animals', 'es-guggenheim-greetings', 'es-faro-test',
  'es-segovia-body', 'es-traje-clothes', 'es-candido-food', 'es-cuenca-house',
  'es-salamanca-school', 'es-greco-feelings', 'es-mayor-games', 'es-consuegra-test',
  'es-portvell-time', 'es-santpau-health', 'es-campnou-sports', 'es-boqueria-shopping',
  'es-metrovalencia-transport', 'es-ciencias-countries', 'es-dali-art', 'es-sagrada-test',
  'es-sevilla-verbs-regular', 'es-merida-verbs-irregular', 'es-donana-nature', 'es-malaga-entertainment',
  'es-triana-recipes', 'es-correos-communication', 'es-mezquita-places', 'es-alhambra-test',
  'es-puertasol-fiestas', 'es-palma-vacaciones', 'es-prado-arte', 'es-bernabeu-deporte',
  'es-teide-medioambiente', 'es-america-hispano', 'es-biblioteca-lectura', 'es-palacio-final-test',
];

const LAUNCH_ADVENTURE = ['en', 'fr', 'it', 'ru', 'zh', 'ja', 'tr'];
const launchRank = (code: string) => { const i = LAUNCH_ADVENTURE.indexOf(code); return i === -1 ? 99 : i; };

/** child: the child whose report to show (child profiles). Omitted = the account as before. */
export async function getParentDashboardData(child?: { id: string; name: string; primary: boolean }): Promise<ParentDashboardData> {
  const byChild = !!child && process.env.NEXT_PUBLIC_PIXA_CHILD_PROFILES === 'on';

  
  // 1️⃣ التحقق من تسجيل دخول ولي الأمر
  const { data: { user } } = await supabase.auth.getUser();
  const isLoggedIn = !!user;
  const parentEmail = user?.email || null;

  let playerQuery = supabase.from('players').select('*');
  let progressQuery = supabase.from('lesson_progress').select('*');
  let subscriptionQuery = supabase.from('subscriptions').select('*').eq('is_active', true);

  // 🔑 إذا كان الأب مسجل دخول -> نبحث بـ user_id من أي مكان في العالم
  if (user) {
    playerQuery = playerQuery.eq('user_id', user.id);
    progressQuery = progressQuery.eq('user_id', user.id);
    if (byChild) progressQuery = child!.primary ? progressQuery.not('device_id', 'like', 'child\\_%') : progressQuery.eq('device_id', 'child_' + child!.id);
    subscriptionQuery = subscriptionQuery.eq('user_id', user.id);
  } else {
    // A guest has no server-side account data. RLS independently enforces this.
    playerQuery = playerQuery.eq('user_id', '00000000-0000-0000-0000-000000000000');
    progressQuery = progressQuery.eq('user_id', '00000000-0000-0000-0000-000000000000');
    subscriptionQuery = subscriptionQuery.eq('user_id', '00000000-0000-0000-0000-000000000000');
  }

  const { data: player } = await playerQuery.limit(1).single();
  const { data: allProgress } = await progressQuery;
  const { data: subscription } = await subscriptionQuery.order('created_at', { ascending: false }).limit(1).single();

  const progressList = normalizeProgressRows(allProgress || []);

  // The nine-language adventure stores its progress in adventure_progress (own rows, registered accounts only).
  let adventureRows: { language: string; lesson_id: string; completed: boolean; updated_at: string | null }[] = [];
  if (user) {
    let apQuery = supabase.from('adventure_progress').select('language,lesson_id,completed,updated_at').eq('user_id', user.id);
    if (byChild) apQuery = apQuery.eq('child_id', child!.primary ? '00000000-0000-0000-0000-000000000000' : child!.id);
    const { data: ap } = await apQuery;
    adventureRows = (ap || []) as typeof adventureRows;
  }
  const adventureLanguages: LanguageStats[] = Object.entries(lessonIndex as Record<string, { name: string; flag: string; color: string; lessons: string[] }>)
    .map(([code, meta]) => {
      const ids = new Set(meta.lessons);
      const done = adventureRows.filter(r => r.language === code && r.completed && ids.has(r.lesson_id));
      const last = done.slice().sort((a, b) => new Date(b.updated_at || 0).getTime() - new Date(a.updated_at || 0).getTime())[0];
      const started = adventureRows.some(r => r.language === code);
      return { code, meta, done, last, started };
    })
    // The five launch languages always show (0% until started); the coming-soon ones only once started.
    .filter(x => x.started || LAUNCH_ADVENTURE.includes(x.code))
    .sort((a, b) => launchRank(a.code) - launchRank(b.code))
    .map(({ code, meta, done, last }) => ({
      langCode: code,
      kind: 'adventure' as const,
      langNameAr: meta.name,
      langFlag: meta.flag,
      langColor: meta.color,
      totalLessons: meta.lessons.length,
      completedLessons: done.length,
      totalStars: 0,
      earnedStars: 0,
      progressPercent: Math.round((done.length / meta.lessons.length) * 100),
      lastLessonName: last?.lesson_id || 'لم يبدأ بعد',
      lastActivity: last?.updated_at || null,
    }));
  const adventureCompleted = adventureLanguages.reduce((n, l) => n + l.completedLessons, 0);
  const adventureDates = adventureRows.filter(r => r.completed && r.updated_at).map(r => r.updated_at as string);

  const germanProgress = progressList.filter(p => !p.lesson_id.startsWith('es-'));
  const spanishProgress = progressList.filter(p => p.lesson_id.startsWith('es-'));

  const germanCompleted = germanProgress.filter(p => p.completed).length;
  const germanStars = germanProgress.reduce((sum, p) => sum + (p.stars || 0), 0);
  const germanLastLesson = germanProgress
    .filter(p => p.completed)
    .sort((a, b) => new Date(b.completed_at || 0).getTime() - new Date(a.completed_at || 0).getTime())[0];

  const spanishCompleted = spanishProgress.filter(p => p.completed).length;
  const spanishStars = spanishProgress.reduce((sum, p) => sum + (p.stars || 0), 0);
  const spanishLastLesson = spanishProgress
    .filter(p => p.completed)
    .sort((a, b) => new Date(b.completed_at || 0).getTime() - new Date(a.completed_at || 0).getTime())[0];

  const totalCompleted = germanCompleted + spanishCompleted + adventureCompleted;
  const totalStars = germanStars + spanishStars;
  const totalPoints = totalStars * 100;

  const completedDates = [
    ...progressList.filter(p => p.completed && p.completed_at).map(p => p.completed_at as string),
    ...adventureDates,
  ].map(d => new Date(d).toDateString());
  const uniqueDates = Array.from(new Set(completedDates)).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  
  let streak = 0;
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  if (uniqueDates[0] === today || uniqueDates[0] === yesterday) {
    streak = 1;
    for (let i = 1; i < uniqueDates.length; i++) {
      const diff = (new Date(uniqueDates[i - 1]).getTime() - new Date(uniqueDates[i]).getTime()) / 86400000;
      if (diff === 1) streak++;
      else break;
    }
  }

  // Real data only: stars earned out of stars possible, counted on completed lessons.
  // No per-skill split is shown, because nothing stored measures listening, speaking
  // or writing separately.
  const MIN_LESSONS_FOR_ACCURACY = 3;
  const completedWithStars = progressList.filter(p => p.completed);
  const accuracyNeeds = Math.max(0, MIN_LESSONS_FOR_ACCURACY - completedWithStars.length);
  const accuracy = accuracyNeeds === 0
    ? Math.round((completedWithStars.reduce((n, p) => n + Math.min(3, p.stars || 0), 0) / (completedWithStars.length * 3)) * 100)
    : null;

  const daysOfWeek = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  const weeklyActivity = daysOfWeek.map((day, i) => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() - (6 - i));
    const dateStr = targetDate.toDateString();
    const count = progressList.filter(p => p.completed_at && new Date(p.completed_at).toDateString() === dateStr).length
      + adventureDates.filter(d => new Date(d).toDateString() === dateStr).length;
    return { day, lessons: count };
  });

  let daysRemaining: number | null = null;
  if (subscription?.expires_at) {
    const expiresAt = new Date(subscription.expires_at);
    const diff = expiresAt.getTime() - new Date().getTime();
    daysRemaining = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  return {
    isLoggedIn,
    parentEmail,
    playerName: (byChild ? child!.name : '') || player?.hero_name || 'بطلنا الصغير',
    playerType: player?.hero_type || 'boy',
    totalPoints,
    totalStars,
    totalCompletedLessons: totalCompleted,
    streakDays: streak,
    languages: [
      {
        langCode: 'de',
        langNameAr: 'الألمانية',
        langFlag: '🇩🇪',
        langColor: '#FFD700',
        totalLessons: GERMAN_LESSON_IDS.length,
        completedLessons: germanCompleted,
        totalStars: GERMAN_LESSON_IDS.length * 3,
        earnedStars: germanStars,
        progressPercent: Math.round((germanCompleted / GERMAN_LESSON_IDS.length) * 100),
        lastLessonName: germanLastLesson?.lesson_id || 'لم يبدأ بعد',
        lastActivity: germanLastLesson?.completed_at || null,
      },
      {
        langCode: 'es',
        langNameAr: 'الإسبانية',
        langFlag: '🇪🇸',
        langColor: '#FF6B35',
        totalLessons: SPANISH_LESSON_IDS.length,
        completedLessons: spanishCompleted,
        totalStars: SPANISH_LESSON_IDS.length * 3,
        earnedStars: spanishStars,
        progressPercent: Math.round((spanishCompleted / SPANISH_LESSON_IDS.length) * 100),
        lastLessonName: spanishLastLesson?.lesson_id || 'لم يبدأ بعد',
        lastActivity: spanishLastLesson?.completed_at || null,
      },
      ...adventureLanguages,
    ],
    accuracy,
    accuracyNeeds,
    weeklyActivity,
    subscription: {
      planType: subscription?.plan_type || 'free',
      isActive: activeSubscription(subscription),
      daysRemaining,
      expiresAt: subscription?.expires_at || null,
    },
  };
    }
