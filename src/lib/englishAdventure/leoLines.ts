/**
 * Leo's lines, as data.
 *
 * Leo is the guide the child hears and reads in the lesson. Every line lives
 * here with an id, the Arabic words as they are shown today, and an optional
 * audio file that the narrator's recording will drop into later. Nothing else
 * in the app needs to change when that audio arrives: a line with a file plays
 * it, a line without one is text.
 */
export type LeoLine = {
  /** Stable id, also the key a recording is named after. */
  id: string;
  /** What the child reads today. */
  ar: string;
  /** The recording, once the narrator has made it. */
  audio?: string;
};

/** Said once, when the lesson opens. */
export const LEO_INTRO: LeoLine = {
  id: 'intro',
  ar: 'مرحبا بيك، أنا ليو، هكون مساعدك الشخصي في رحلتك في تعلم الإنجليزية',
  audio: '/guide/en/leo/intro.mp3',
};

/** One line per stage, saying what the child is doing in it. */
export const LEO_STAGE: Record<string, LeoLine> = {
  'word-teach': {id: 'teach', ar: 'اسمع الكلمة دي', audio: '/guide/en/leo/teach.mp3'},
  'word-use': {id: 'use', ar: 'شوف الكلمة واختارها', audio: '/guide/en/leo/use.mp3'},
  'word-speech': {id: 'speak', ar: 'دورك تقول الكلمة بصوتك', audio: '/guide/en/leo/speak.mp3'},
  'word-write': {id: 'write', ar: 'أنت كده سمعت الكلمة وفهمت معناها، يلا نكتبها', audio: '/guide/en/leo/write.mp3'},
  'word-order': {id: 'order', ar: 'رتّب الكلمات عشان تطلع الجملة صح', audio: '/guide/en/leo/order.mp3'},
};
