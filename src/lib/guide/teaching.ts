import {teachingTake, type TeachingTake} from './teachingTakes';

/**
 * The teaching order he set: Leo says the word and its meaning before any card
 * asks for it. Nothing is tested before it is taught, and no card falls back to
 * a device voice.
 *
 * For a card the order is: the framing line for that kind of card, then each
 * word's own teaching take (word, then its Arabic meaning), then the word's
 * pronunciation take the lesson already has, then the card itself.
 */

/** The framing line that belongs to a kind of card. */
const KIND_INTRO: Record<string, string> = {
  choice: 'word-intro',
  listen: 'word-intro',
  order: 'word-intro',
  paint: 'colour-intro',
  body: 'body-intro',
};

/** A word the lesson teaches, by its English spelling, to its teaching take. */
const WORD_SLUGS: Record<string, string> = {
  // greetings and names
  hello: 'gw-hello',
  goodbye: 'gw-goodbye',
  friend: 'gw-friend',
  'hi, nora': 'gw-hi-nora',
  'what is your name': 'gw-what-name',
  'what is your name?': 'gw-what-name',
  'my name is nora': 'gw-my-name-nora',
  'my name is nora.': 'gw-my-name-nora',
  // numbers
  one: 'num-one', two: 'num-two', three: 'num-three', four: 'num-four', five: 'num-five',
  six: 'num-six', seven: 'num-seven', eight: 'num-eight', nine: 'num-nine', ten: 'num-ten',
  // family
  mother: 'fam-mother', father: 'fam-father', sister: 'fam-sister', brother: 'fam-brother',
  grandmother: 'fam-grandmother', grandfather: 'fam-grandfather', baby: 'fam-baby', family: 'fam-family',
  // colours
  red: 'col-red', blue: 'col-blue', green: 'col-green', yellow: 'col-yellow',
  black: 'col-black', white: 'col-white', orange: 'col-orange', pink: 'col-pink',
  // body
  head: 'bod-head', hair: 'bod-hair', eye: 'bod-eye', ear: 'bod-ear', nose: 'bod-nose',
  mouth: 'bod-mouth', hand: 'bod-hand', arm: 'bod-arm', leg: 'bod-leg', foot: 'bod-foot',
};

/** The three sentences the first map asks a child to arrange. */
const SENTENCE_SLUGS: Record<string, string> = {
  'this is my family': 'fam-sentence',
  'this is my family.': 'fam-sentence',
  'it is blue': 'col-sentence',
  'it is blue.': 'col-sentence',
  'touch your head': 'bod-sentence',
  'touch your head.': 'bod-sentence',
};

/** The small words a sentence is built from. They are taught on their own. */
const FUNCTION_SLUGS: Record<string, string> = {
  this: 'fw-this', is: 'fw-is', my: 'fw-my', family: 'fw-family',
  'my name': 'fw-my-name', 'your name': 'fw-your-name', what: 'fw-what',
  i: 'fw-i', am: 'fw-am', six: 'fw-six', it: 'fw-it', touch: 'fw-touch', head: 'fw-head',
};

function clean(word: string): string {
  return word.toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim();
}

/** The teaching takes a card needs, in the order he set. */
export function teachingPlan(kind: string, words: string[]): TeachingTake[] {
  const plan: TeachingTake[] = [];
  const seen = new Set<string>();
  const push = (slug: string | undefined) => {
    if (!slug || seen.has(slug)) return;
    const take = teachingTake(slug);
    if (!take) return;
    seen.add(slug);
    plan.push(take);
  };
  push(KIND_INTRO[kind]);
  for (const raw of words) {
    if (!raw) continue;
    const word = clean(raw);
    const sentence = SENTENCE_SLUGS[word];
    if (sentence) {
      // A sentence is only asked after its small words have each been taught.
      for (const part of word.split(' ')) push(FUNCTION_SLUGS[part]);
      push(sentence);
      continue;
    }
    push(WORD_SLUGS[word]);
  }
  return plan;
}

/** Every card word with no teaching take, so nothing ships silent. */
export function missingTakes(words: string[]): string[] {
  const missing: string[] = [];
  for (const raw of words) {
    if (!raw) continue;
    const word = clean(raw);
    if (SENTENCE_SLUGS[word] || WORD_SLUGS[word] || FUNCTION_SLUGS[word]) continue;
    if (!missing.includes(raw)) missing.push(raw);
  }
  return missing;
}
