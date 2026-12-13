/**
 * Which music belongs to which lesson.
 *
 * Every loop is a Kevin MacLeod track from incompetech.com, Creative Commons
 * Attribution 4.0 (free for commercial use, credit required). The loops were
 * trimmed to about 70 seconds, loudness-levelled and crossfaded so they repeat
 * without a click. Full credits and licence links live on /credits and in
 * public/audio/music/CREDITS.md.
 */

export type MusicLang = 'de' | 'es' | 'en' | 'fr' | 'it' | 'ru' | 'ja' | 'zh' | 'tr';
export type MusicVariant = 'calm' | 'bright';

export interface MusicTrack {
  slug: string;
  src: string;
  lang: MusicLang;
  langLabel: string;
  variant: MusicVariant;
  title: string;
  author: string;
  licence: string;
  licenceUrl: string;
  sourceUrl: string;
}

const AUTHOR = 'Kevin MacLeod';
const LICENCE = 'Creative Commons Attribution 4.0 (CC BY 4.0)';
const LICENCE_URL = 'https://creativecommons.org/licenses/by/4.0/';
const SOURCE_URL = 'https://incompetech.com/music/royalty-free/music.html';

const LANG_LABEL: Record<MusicLang, string> = {
  de: 'الألمانية',
  es: 'الإسبانية',
  en: 'الإنجليزية',
  fr: 'الفرنسية',
  it: 'الإيطالية',
  ru: 'الروسية',
  ja: 'اليابانية',
  zh: 'الصينية',
  tr: 'التركية',
};

function track(
  lang: MusicLang,
  variant: MusicVariant,
  title: string,
): MusicTrack {
  const slug = `${lang}-${variant}`;
  return {
    slug,
    src: `/audio/music/${slug}.mp3`,
    lang,
    langLabel: LANG_LABEL[lang],
    variant,
    title,
    author: AUTHOR,
    licence: LICENCE,
    licenceUrl: LICENCE_URL,
    sourceUrl: SOURCE_URL,
  };
}

export const MUSIC_TRACKS: Record<string, MusicTrack> = {
  // German: a toy-box waltz for lessons, a Bavarian band for the playful ones.
  'de-calm': track('de', 'calm', 'Teddy Bear Waltz'),
  'de-bright': track('de', 'bright', 'Meanwhile in Bavaria'),
  // Spanish: classical guitar, then accordion and marimba.
  'es-calm': track('es', 'calm', 'Morning'),
  'es-bright': track('es', 'bright', 'Del Rio Bravo'),
  // English: soft acoustic guitar, then ukulele and marimba.
  'en-calm': track('en', 'calm', 'Clear Air'),
  'en-bright': track('en', 'bright', 'Carefree'),
  // French: solo accordion, then a relaxed jazz trio.
  'fr-calm': track('fr', 'calm', 'Parisian'),
  'fr-bright': track('fr', 'bright', 'Jazz Brunch'),
  // Italian: night-time sax, then a tarantella.
  'it-calm': track('it', 'calm', 'Night in Venice'),
  'it-bright': track('it', 'bright', 'Bushwick Tarantella'),
  // Russian: pastoral harp and choir, then balalaika.
  'ru-calm': track('ru', 'calm', 'Ascending the Vale'),
  'ru-bright': track('ru', 'bright', 'Padanaya Blokov'),
  // Japanese: solo koto, then koto with cello and flute.
  'ja-calm': track('ja', 'calm', 'Ripples'),
  'ja-bright': track('ja', 'bright', 'Senbazuru'),
  // Chinese: guzheng, then erhu and pipa.
  'zh-calm': track('zh', 'calm', 'Guzheng City'),
  'zh-bright': track('zh', 'bright', 'Shenyang'),
  // Turkish: Middle-Eastern dulcimer and percussion.
  'tr-calm': track('tr', 'calm', 'Desert City'),
  'tr-bright': track('tr', 'bright', 'Ibn Al-Noor'),
};

/** Pages that are not lessons (marketing, account, checkout, tools). */
const OFF_LIMITS =
  /^\/(admin|pricing|plans|checkout|receipt|login|signup|parents|privacy|terms|levels|books|coming-soon|session-migrate|credits|api)(\/|$)/;

/** Lively topics get the brighter loop; everything else gets the calm one. */
const LIVELY = /(games?|spiel|sports?|deporte|fiestas?|festejos|vacaciones|holidays|toys|entertainment)/;

function languageFor(pathname: string): MusicLang | null {
  if (pathname.startsWith('/language-adventure')) {
    if (pathname.startsWith('/language-adventure/italian')) return 'it';
    if (pathname.startsWith('/language-adventure/russian')) return 'ru';
    if (pathname.startsWith('/language-adventure/japanese')) return 'ja';
    if (pathname.startsWith('/language-adventure/chinese')) return 'zh';
    if (pathname.startsWith('/language-adventure/turkish')) return 'tr';
    // /language-adventure is the French course.
    return 'fr';
  }
  if (pathname.startsWith('/adults-world')) {
    // The hub page has no lesson open; only the lesson itself gets music.
    return pathname.startsWith('/adults-world/lesson') ? 'de' : null;
  }
  if (pathname.includes('character-and-map')) return null; // map screens stay quiet
  if (pathname.includes('german')) return 'de';
  if (pathname.includes('spanish')) return 'es';
  if (pathname.includes('english')) return 'en';
  return null;
}

export function trackForRoute(pathname: string | null | undefined): MusicTrack | null {
  if (!pathname) return null;
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (path === '/' || OFF_LIMITS.test(path)) return null;
  const lang = languageFor(path);
  if (!lang) return null;
  const variant: MusicVariant = LIVELY.test(path) ? 'bright' : 'calm';
  return MUSIC_TRACKS[`${lang}-${variant}`] ?? null;
}

/**
 * Colours taken from each world's own buttons, so the sound control looks like it
 * was made by the lesson it sits in rather than dropped on top of it.
 * German lessons: the purple speaker button (#9D4EDD → #7209B7).
 * Spanish: the red-pink listen button. English: the amber primary button.
 * Language Adventure (French, Italian, Russian, Japanese, Chinese, Turkish): gold on teal.
 */
export interface AudioTheme {
  from: string;
  to: string;
  border: string;
  glow: string;
  ink: string;
}

const TEAL_GOLD: AudioTheme = {
  from: '#f3c77f',
  to: '#e0a94e',
  border: '#ffe7b0',
  glow: 'rgba(243,199,127,.5)',
  ink: '#16373c',
};

const THEME: Record<MusicLang, AudioTheme> = {
  de: { from: '#9D4EDD', to: '#7209B7', border: 'rgba(255,255,255,.4)', glow: 'rgba(157,78,221,.6)', ink: '#ffffff' },
  es: { from: '#FF4D6D', to: '#DC2626', border: 'rgba(255,255,255,.45)', glow: 'rgba(255,77,109,.55)', ink: '#ffffff' },
  en: { from: '#FFB703', to: '#FB8500', border: 'rgba(255,255,255,.5)', glow: 'rgba(255,183,3,.55)', ink: '#3a2400' },
  fr: TEAL_GOLD,
  it: TEAL_GOLD,
  ru: TEAL_GOLD,
  ja: TEAL_GOLD,
  zh: TEAL_GOLD,
  tr: TEAL_GOLD,
};

export function themeFor(track: MusicTrack | null): AudioTheme {
  return track ? THEME[track.lang] : THEME.de;
}

export function allTracks(): MusicTrack[] {
  return Object.values(MUSIC_TRACKS);
}
