// The hero a child picks once should follow him into every language on this device.
// Each language still keeps its own key (and its own age band if it asks one); when its
// key is empty, the hero chosen in any other language is used instead of asking again.

export type SharedHero = { hero: 'boy' | 'girl'; name: string; age?: '6-7' | '8-9' | '10-11' };

const LANG_KEYS = ['pixa-en-guest-hero', 'pixa-hero-fr', 'pixa-hero-it', 'pixa-hero-ru', 'pixa-hero-zh', 'pixa-hero-ja', 'pixa-hero-tr'];

function parse(raw: string | null): SharedHero | null {
  if (!raw) return null;
  try {
    const h = JSON.parse(raw);
    if (h && (h.hero === 'boy' || h.hero === 'girl') && typeof h.name === 'string') {
      const age = h.age === '6-7' || h.age === '8-9' || h.age === '10-11' ? h.age : undefined;
      return { hero: h.hero, name: h.name, age };
    }
  } catch { /* ignore a broken entry */ }
  return null;
}

function pair(nameKey: string, typeKey: string): SharedHero | null {
  const name = localStorage.getItem(nameKey);
  const type = localStorage.getItem(typeKey);
  if (!name || (type !== 'boy' && type !== 'girl')) return null;
  return { hero: type, name };
}

/** Returns the hero for `ownKey`, or the one chosen in another language, or null. Same shape the pages already read. */
export function readSharedHero(ownKey: string): SharedHero | null {
  if (typeof window === 'undefined') return null;
  try {
    const own = parse(localStorage.getItem(ownKey));
    if (own) return own;
    for (const k of LANG_KEYS) {
      if (k === ownKey) continue;
      const h = parse(localStorage.getItem(k));
      if (h) return h;
    }
    // English keeps its hero per account: 'pixa-en-hero:<user id>'.
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === ownKey || !k.startsWith('pixa-en-hero:')) continue;
      const h = parse(localStorage.getItem(k));
      if (h) return h;
    }
    return pair('heroName', 'heroType') || pair('englishHeroName', 'englishHeroType');
  } catch {
    return null;
  }
}
