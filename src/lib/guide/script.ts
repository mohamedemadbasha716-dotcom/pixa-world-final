/**
 * Guide script: the lines the lesson character says, per language.
 *
 * One entry per lesson stage. Each entry carries its own text, an optional
 * pre-recorded audio source, and a cache key, so a recorded take can drop in
 * later without touching the component or the lesson page.
 *
 * Rules the lines follow (from the product decision):
 * - one sentence, two at most; the guide unblocks a child, it never holds one;
 * - fixed lines, never a chat: the character says its line, it does not answer;
 * - spoken once per stage type, silent on repeats unless the child taps it.
 */

export interface GuideEntry {
  /** Stable id, also the cache key for a recorded take. */
  id: string;
  /** What the child reads and hears. */
  text: string;
  /** Optional pre-recorded audio; when present it is used before any TTS. */
  audio?: string;
  /** BCP-47 locale for the spoken line. Defaults to the script's voiceLocale. */
  voiceLocale?: string;
  /** Another recorded take to use when `audio` is missing. */
  audioFallback?: string;
  /**
   * Never fall through to the device voice for this line. A guide line must
   * sound like the character or not speak at all; a line in a different voice
   * in the middle of a lesson is worse than a moment of quiet.
   */
  recordedOnly?: boolean;
}

export interface GuideContext {
  /** The name the child signed up with, when the platform knows it. */
  name?: string;
  /** The letter this stage is about, for the lines that name it. */
  letter?: string;
  /** True on the very first letter of the lesson, where the journey is introduced. */
  first?: boolean;
}

export type GuideLine = GuideEntry | ((ctx: GuideContext) => GuideEntry);

export interface GuideScript {
  /** Language of the lesson the guide is walking the child through. */
  language: string;
  /** Character name shown in the bubble's label. */
  character: string;
  /** Locale the guide speaks in (the child's own language, not the lesson's). */
  voiceLocale: string;
  /** Keyed by lesson stage id. */
  lines: Record<string, GuideLine>;
}

const line = (id: string, text: string, audio?: string): GuideEntry => ({
  id,
  text,
  // A recorded take lives here once it exists. While the file is missing the
  // speaker falls through to /api/tts and then to the device voice, so the
  // preview works before the takes are recorded.
  audio: audio ?? `/guide/en/letters/${id}.mp3`,
});

/**
 * English letters lesson, Leo the lion.
 * Stage ids match the phonics page's Phase type.
 */
export const englishLettersGuide: GuideScript = {
  language: 'en',
  character: 'ليو',
  voiceLocale: 'ar-EG',
  lines: {
    // The intro is recorded in two halves so the child's own name can sit between
    // them: intro_a «أهلاً بيك يا», the name, then intro_b.
    'intro-a': () => line('intro-a', 'أهلاً بيك يا', '/guide/en/letters/intro_a.mp3'),
    'intro-b': () =>
      line('intro-b', 'أنا ليو، صاحبك في رحلة الإنجليزي. هبدأ معاك من أول حرف، وأقولك كل خطوة تعملها.', '/guide/en/letters/intro_b.mp3'),
    // The first letter introduces the journey; every letter after it gets the
    // short line, so a child on B is not told "we'll start with the first
    // letter" while B is on screen. Each take carries its own caption.
    // On the map, before the first lesson: Leo introduces himself, points at the
    // lesson and stops. The lesson's own name is on screen, so the take stays
    // generic and the label carries the specific.
    'map-intro': () =>
      line(
        'map-intro',
        'أهلاً بيك! أنا ليو، هكون صديقك في رحلة تعلم الإنجليزي. ادخل الدرس الأول عشان نبدأ مع بعض.',
        '/guide/en/map_intro.mp3',
      ),
    // The lesson opens by saying where the child is and what this stage wants
    // from him, before anything else on the stage speaks. One take for every
    // lesson entry, so it carries no letter and nothing is spliced.
    'learn-letter': ({ first }) =>
      first
        ? {
            id: 'lesson-open',
            text: 'إحنا في درس الحروف، أول درس معانا. هنبدأ بأول حرف: اسمع الحرف من السماعة، واكتبه في الخانة اللي قدامك.',
            audio: '/guide/en/letters/lesson-open.mp3',
            recordedOnly: true,
          }
        : line(
            'learn-letter-generic',
            'شايف الحرف ده؟ دوس على السماعة تسمع نطقه.',
            '/guide/en/letters/learn_letter_generic.mp3',
          ),
    // After Leo names the letter: how to hear it again, and what to do next.
    // One generic sentence for every letter, so nothing here is spliced.
    'learn-letter-guide': () => ({
      id: 'learn-letter-guide',
      text: 'دوس على السماعة تسمعه تاني. وبعدين اكتب الحرف.',
      audio: '/guide/en/letters/learn-letter-guide.mp3',
      recordedOnly: true,
    }),
    'learn-letter-next': () =>
      line('learn-letter-next', 'دلوقتي اكتب الحرف في الخانة، أو اختار من الاختيارات.'),
    // The word stage: Leo says the word itself (its own take, from the lesson),
    // then this one generic sentence - hear it again, then write it. Identical
    // for every word, so nothing is spliced.
    'learn-word': () => ({
      id: 'learn-word',
      text: 'دوس على السماعة تسمعها تاني. وبعدين اكتب الكلمة.',
      audio: '/guide/en/letters/learn-word-guide.mp3',
      recordedOnly: true,
    }),
    'speak-word': () => line('speak-word', 'دورك انت. قول الكلمة بصوتك.'),
    'use-word': () => line('use-word', 'دلوقتي اختار الكلمة الصح.', '/guide/en/letters/use-word.mp3'),
    test: () => line('test', 'آخر حاجة في المجموعة. جاوب لوحدك، وأنا معاك.'),
    'next-letter': () =>
      line('next-letter', 'خلصنا الحرف ده. يلا بينا للحرف اللي بعده.', '/guide/en/letters/next-letter.mp3'),
    'next-after-letter': () => line('next-after-letter', 'تمام! يلا نشوف كلمة بتبدأ بالحرف ده.'),
    'next-after-word': () => line('next-after-word', 'حلو! دلوقتي هسمعك انت.'),
    'next-after-speak': () => line('next-after-speak', 'برافو عليك! يلا للحرف اللي بعده.'),
    'group-success': () => line('group-success', 'خلصت المجموعة كلها. يلا نكمّل.'),
  },
};

const scripts: Record<string, GuideScript> = {
  en: englishLettersGuide,
};

/** The guide script for a lesson language, when one exists. */
export function guideFor(language: string): GuideScript | null {
  return scripts[language] ?? null;
}

/** Resolve a line for a stage, with the child's context applied. */
export function lineFor(script: GuideScript, stageId: string, ctx: GuideContext = {}): GuideEntry | null {
  const entry = script.lines[stageId];
  if (!entry) return null;
  return typeof entry === 'function' ? entry(ctx) : entry;
}
