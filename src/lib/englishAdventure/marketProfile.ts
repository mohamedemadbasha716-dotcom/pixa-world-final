/**
 * A curriculum profile per market.
 *
 * The lessons themselves do not change from one market to another: same words,
 * same cards, same tasks. What changes is the order they are taught in and which
 * letter track the child starts on. So the order lives here as data, a market
 * names its profile, and the app reads it. The player never learns about markets,
 * and a second market is a new entry in this table, not a code change.
 *
 * The default profile is the order the map has today, so adding this changes
 * nothing until a profile says otherwise.
 */
export type LetterTrack = 'alphabet' | 'phonics';

export type MarketProfile = {
  /** Short market id, also the value of PIXA_MARKET. */
  id: string;
  /** What this market is called where a person reads it. */
  name: string;
  /** The letter track the first map starts on. */
  letterTrack: LetterTrack;
  /** The stations of the first map, in the order this market teaches them. */
  lessonOrder: string[];
  /**
   * How many new items a child takes before he applies them in a game. Every
   * block ends with a game, so this number is part of the curriculum, not a
   * layout choice.
   */
  blockSize: number;
};

export const MARKETS: Record<string, MarketProfile> = {
  // Egypt and the Arab market: the curriculum order the lessons were written in.
  eg: {
    id: 'eg',
    name: 'مصر',
    letterTrack: 'alphabet',
    lessonOrder: ['hello', 'numbers', 'family', 'colours', 'body'],
    blockSize: 5,
  },
  // A second profile, kept identical for now. It exists so the mechanism is
  // real: change this list and the map is taught in that order, with no other
  // edit anywhere.
  intl: {
    id: 'intl',
    name: 'International',
    letterTrack: 'alphabet',
    lessonOrder: ['hello', 'numbers', 'family', 'colours', 'body'],
    blockSize: 5,
  },
};

export const DEFAULT_MARKET = 'eg';

/** The profile a market runs on. An unknown market falls back to the default. */
export function marketProfile(id?: string | null): MarketProfile {
  const key = String(id || DEFAULT_MARKET).trim().toLowerCase();
  return MARKETS[key] ?? MARKETS[DEFAULT_MARKET];
}

/**
 * Put the lessons in the profile's order. A lesson the profile does not name
 * keeps its own place after the named ones, so a new lesson is never lost just
 * because a market has not been told about it yet.
 */
export function sequenceLessons<T extends {id: string}>(lessons: T[], profile: MarketProfile = marketProfile()): T[] {
  const rank = new Map(profile.lessonOrder.map((id, index) => [id, index]));
  return lessons
    .map((lesson, index) => ({
      lesson,
      index,
      rank: rank.has(lesson.id) ? (rank.get(lesson.id) as number) : profile.lessonOrder.length + index,
    }))
    .sort((a, b) => a.rank - b.rank)
    .map((entry) => entry.lesson);
}
