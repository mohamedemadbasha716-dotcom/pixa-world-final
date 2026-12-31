import type {GuideEntry} from './script';
import {GENERATED_TAKES} from './takes.generated';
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

/**
 * The lines that carry one card, in his order: he says the word himself, then
 * tells the child to hear it again from the speaker, then says what this card
 * wants from him. One line per kind of card - a choice card, a writing card and
 * a speaking card never share one generic sentence, and a card with no writing
 * on it never mentions writing.
 *
 * Every line here is a recorded take or silence. The caption and the voice are
 * the same record, and a line in another voice in the middle of a lesson is
 * worse than a moment of quiet.
 */

/** Leo opens the lesson: who he is, and what he does for the child. */
export const WELCOME_ENTRY: GuideEntry = {
  id: 'welcome-en',
  text: 'أهلاً بيك! أنا ليو، صاحبك في رحلة تعلم الإنجليزي. أنا هعلّمك كل كلمة الأول، وبعدين تسمعها من السماعة.',
  /* This line was never recorded. intro/ holds five takes - word, colour, body, greeting and the
     letters example - and none of them is the welcome, so the path that used to sit here answered
     404 on the first page of every lesson. Nothing is played until the take exists; the caption
     still carries the words, and recordedOnly keeps a device voice out of it. */
  audio: '',
  recordedOnly: true,
};

/** After he has said the word: hear that same word again from the speaker. */
export const HEAR_AGAIN_ENTRY: GuideEntry = {
  id: 'hear-again',
  text: 'دلوقتي اسمعها تاني من السماعة.',
  /* card/ holds a README and no takes, so this path 404s on every card that plays a sound. The
     step is not lost: the card itself plays the word straight after it. Silence, no dead request. */
  audio: '',
  recordedOnly: true,
};

/** What this kind of card wants, said only after the word has been said. */
const CARD_ENTRY: Record<string, GuideEntry> = {
  choice: {
    id: 'card-choice',
    text: 'اختر الكلمة',
    // The short take was never recorded, so the recorded line he already made for this card
    // is the line: one request, his voice, no 404 in between.
    audioFallback: '/guide/en/stages/pick.mp3',
    recordedOnly: true,
  },
  write: {
    id: 'card-write',
    text: 'اكتب الكلمة',
    audioFallback: '/guide/en/stages/write.wav',
    recordedOnly: true,
  },
  say: {
    id: 'card-say',
    text: 'اضغط على المايك وقول الكلمة اللي سمعتها بصوتك.',
    audioFallback: '/guide/en/letters/speak-word.mp3',
    recordedOnly: true,
  },
};
CARD_ENTRY.pick = CARD_ENTRY.choice;

/** The card line for a kind of card, or null when the card is not one of the three. */
export function cardEntry(kind: string): GuideEntry | null {
  return CARD_ENTRY[kind] ?? null;
}

/** The "hear it again from the speaker" step, on every card that plays a sound. */
export function againEntry(kind: string): GuideEntry | null {
  if (kind === 'order' || kind === 'load') return null;
  return HEAR_AGAIN_ENTRY;
}

/** A word the lesson teaches, by its English spelling, to its teaching take. */
/** The same slug rule the generator writes with, so a row and a lookup cannot disagree. */
const slugOf = (word: string) => String(word).toLowerCase().normalize('NFKD')
  .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 60);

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
  'i am omar': 'u1s-i-am-omar',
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
  const gen = GENERATED_TAKES[slug];
  if (gen) return {folder: 'words', slug, line: gen.line, audio: gen.audio};
  return null;
}

/**
 * The takes that pronounce a card's own word, or its sentence, in his voice.
 * This is the first thing a child hears on a card: the word from Leo, before
 * the speaker and before anything is asked. It plays on every card that shows
 * the word, not once per lesson, because the card is where the child needs it.
 */
export function wordTakes(words: string[]): TeachingTake[] {
  const plan: TeachingTake[] = [];
  const seen = new Set<string>();
  const push = (slug: string | undefined, folder: 'intro' | 'words' | 'fw' = 'words') => {
    if (!slug || seen.has(slug)) return;
    const found = take(slug, folder);
    if (!found) return;
    seen.add(slug);
    plan.push(found);
  };
  for (const raw of words) {
    if (raw === null || raw === undefined || raw === '') continue;
    const word = clean(raw);
    // A sentence is one thing to say, not its words one by one: the words of a
    // sentence are not new vocabulary and saying them alone teaches nothing.
    const sentence = SENTENCE_SLUGS[word];
    if (sentence) {
      push(sentence);
      continue;
    }
    const named = WORD_SLUGS[word];
    if (named) push(named);
    else { push(FUNCTION_SLUGS[word], 'fw'); push(slugOf(word)); }
  }
  return plan;
}

/**
 * Every word the take library can say, as one table: the English word the card shows,
 * to the take that pronounces it with its Arabic meaning. The lesson player asks this
 * table per card instead of asking the device voice.
 */
export function allWordTakes(): Record<string, TeachingTake> {
  const out: Record<string, TeachingTake> = {};
  for (const key of [
    ...Object.keys(WORD_SLUGS),
    ...Object.keys(SENTENCE_SLUGS),
    ...Object.keys(FUNCTION_SLUGS),
  ]) {
    if (out[key]) continue;
    const found = wordTakes([key])[0];
    if (found) out[key] = found;
  }
  // Generated takes are keyed by slug; the client asks by the card's own line, which is the
  // first half of the take's line ("Hello, bird!، معناها ..." -> "Hello, bird!").
  for (const [slug, g] of Object.entries(GENERATED_TAKES)) {
    const word = String(g.line).split('، معناها ')[0].trim();
    if (word && !out[word]) out[word] = {folder: 'words', slug, line: g.line, audio: g.audio};
    // The printed line resolves to its own take even when the word already has an older one:
    // otherwise a card that asks with the whole line misses a take that exists on disk.
    const full = String(g.line).trim();
    if (full && !out[full]) out[full] = {folder: 'words', slug, line: g.line, audio: g.audio};
  }
  return out;
}

/** Every card word with no teaching take, so nothing ships silent. */
export function missingTakes(words: string[]): string[] {
  const missing: string[] = [];
  for (const raw of words) {
    if (raw === null || raw === undefined || raw === '') continue;
    const word = clean(raw);
    if (SENTENCE_SLUGS[word] || WORD_SLUGS[word] || FUNCTION_SLUGS[word]) continue;
    if (GENERATED_TAKES[slugOf(word)]) continue;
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
