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
  paint: 'colour-intro',
  body: 'body-intro',
  // The write, say and pick screens are the three steps of one new word, so the
  // word is introduced once, on the first of them.
  write: 'word-intro',
  say: 'word-intro',
  pick: 'word-intro',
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
  // The cards that ask for a number carry the digit, not the word.
  '1': 'num-one', '2': 'num-two', '3': 'num-three', '4': 'num-four', '5': 'num-five',
  '6': 'num-six', '7': 'num-seven', '8': 'num-eight', '9': 'num-nine', '10': 'num-ten',
  // family
  mother: 'fam-mother', father: 'fam-father', sister: 'fam-sister', brother: 'fam-brother',
  grandmother: 'fam-grandmother', grandfather: 'fam-grandfather', baby: 'fam-baby', family: 'fam-family',
  // colours
  red: 'col-red', blue: 'col-blue', green: 'col-green', yellow: 'col-yellow',
  black: 'col-black', white: 'col-white', orange: 'col-orange', pink: 'col-pink',
  // unit 1, Welcome to My School
  hi: 'u1-hi',
  'this is my friend': 'u1-this-is-my-friend',
  book: 'u1-book', pen: 'u1-pen', bag: 'u1-bag', desk: 'u1-desk', chair: 'u1-chair',
  'this is my book': 'u1-this-is-my-book',
  'stand up': 'u1-stand-up', 'sit down': 'u1-sit-down',
  'open your book': 'u1-open-your-book', 'close your book': 'u1-close-your-book',
  listen: 'u1-listen', look: 'u1-look',
  'how old are you': 'u1-how-old',
  // unit 1 letters: the book's own three words each
  tomato: 'word-t-tomato', table: 'word-t-table', tree: 'word-t-tree',
  ink: 'word-i-ink', insect: 'word-i-insect', ill: 'word-i-ill',
  // body
  head: 'bod-head', hair: 'bod-hair', eye: 'bod-eye', ear: 'bod-ear', nose: 'bod-nose',
  mouth: 'bod-mouth', hand: 'bod-hand', arm: 'bod-arm', leg: 'bod-leg', foot: 'bod-foot',
};

/** The three sentences the first map asks a child to arrange. */
const SENTENCE_SLUGS: Record<string, string> = {
  'this is my family': 'fam-sentence',
  'it is blue': 'col-sentence',
  'touch your head': 'bod-sentence',
  // The four the owner recorded after the audit: the sentences the first map
  // asks for that had no take of their own.
  'it is pink': 'col-sentence-pink',
  'my name is omar': 'gw-my-name-omar',
  'goodbye, friends': 'gw-goodbye-friends',
  'i am six': 'num-sentence-six',
  // unit 1 sentences
  'hello, i am omar': 'u1s-hello-omar',
  'this is my friend': 'u1s-this-is-my-friend',
  'open your book, please': 'u1s-open-book-please',
  'sit down, please': 'u1s-sit-down-please',
  'i have a pen': 'u1s-i-have-a-pen',
  'it is a tree': 'u1s-it-is-a-tree',
  'it is an insect': 'u1s-it-is-an-insect',
  'i can see three books': 'u1s-i-can-see-books',
};

/** The small words a sentence is built from. They are taught on their own. */
const FUNCTION_SLUGS: Record<string, string> = {
  this: 'fw-this', is: 'fw-is', my: 'fw-my', family: 'fw-family',
  'my name': 'fw-my-name', 'your name': 'fw-your-name', what: 'fw-what',
  i: 'fw-i', am: 'fw-am', six: 'fw-six', it: 'fw-it', touch: 'fw-touch', head: 'fw-head',
};

function clean(word: string): string {
  return String(word ?? '').toLowerCase().replace(/\s+/g, ' ').replace(/[.,!?;:]+$/, '').trim();
}

/**
 * The takes are keyed by the folder they live in, so a slug alone finds
 * nothing. This was the whole teaching pass failing silently: every lookup
 * missed, every card went unannounced, and nothing said why.
 */
function take(slug: string | undefined, folder: 'intro' | 'words' | 'fw'): TeachingTake | null {
  if (!slug) return null;
  // A slug is filed under the folder it was recorded in, and the same slug list
  // now spans several folders (the unit takes live under u1). Try the folder the
  // caller expects first, then the others, so a take is found wherever it sits
  // rather than going silent because its folder moved.
  const folders: string[] = [folder, 'words', 'u1', 'fw', 'intro', 'game'];
  for (const name of folders) {
    const found = teachingTake(name + ':' + slug);
    if (found) return found;
  }
  return null;
}

/** The teaching takes a card needs, in the order he set. */
export function teachingPlan(kind: string, words: string[]): TeachingTake[] {
  const plan: TeachingTake[] = [];
  const seen = new Set<string>();
  const push = (slug: string | undefined, folder: 'intro' | 'words' | 'fw' = 'words') => {
    if (!slug || seen.has(slug)) return;
    const found = take(slug, folder);
    if (!found) return;
    seen.add(slug);
    plan.push(found);
  };
  push(KIND_INTRO[kind], 'intro');
  for (const raw of words) {
    if (raw === null || raw === undefined || raw === '') continue;
    const word = clean(raw);
    const sentence = SENTENCE_SLUGS[word];
    if (sentence) {
      // A sentence is only asked after its small words have each been taught.
      for (const part of word.split(' ')) push(FUNCTION_SLUGS[part], 'fw');
      push(sentence);
      continue;
    }
    // A card's own words include the small ones ("is", "my", "this"), and those
    // live in their own folder.
    const named = WORD_SLUGS[word];
    if (named) push(named);
    else push(FUNCTION_SLUGS[word], 'fw');
  }
  return plan;
}

/** Every card word with no teaching take, so nothing ships silent. */
export function missingTakes(words: string[]): string[] {
  const missing: string[] = [];
  for (const raw of words) {
    if (raw === null || raw === undefined || raw === '') continue;
    const word = clean(raw);
    if (SENTENCE_SLUGS[word] || WORD_SLUGS[word] || FUNCTION_SLUGS[word]) continue;
    const label = String(raw);
    if (!missing.includes(label)) missing.push(label);
  }
  return missing;
}

/** The kind of game a card is, as the game takes are named. */
const GAME_KIND: Record<string, string> = {
  choice: 'choice',
  listen: 'listen',
  order: 'order',
  paint: 'paint',
  body: 'body',
  load: 'numbers',
};

/**
 * Leo inside a game, the way a teacher carries a child through it: he says the
 * answer was right, he corrects it kindly when it is not, and he moves him on.
 * A game kind with no take returns null and says nothing rather than borrowing
 * another kind's voice.
 */
/**
 * The three moments of a situational game: arriving in the place, being inside
 * it, and leaving it at the end. A unit's game is a situation, not a quiz in a
 * frame, and these are the lines that carry the place.
 */
export function sceneLine(moment: 'arrive' | 'classroom' | 'over'): TeachingTake | null {
  return teachingTake('scene:scene-' + moment);
}

export function sayLine(moment: 'right' | 'wrong' | 'next'): TeachingTake | null {
  return teachingTake('say:say-' + moment);
}

export function gameLine(kind: string, moment: 'right' | 'wrong' | 'next'): TeachingTake | null {
  // The two games that are not one of the six card kinds: the letter game and
  // the unit's closing game, each with its own voice.
  if (kind === 'letter-game') return teachingTake('u1:lg-' + moment);
  if (kind === 'unit-final') return teachingTake('u1:uf-' + moment);
  const game = GAME_KIND[kind];
  if (!game) return null;
  return teachingTake('game:game-' + game + '-' + moment);
}
