/**
 * One rule for a written answer, in one place.
 *
 * Three paths grade a child's answer in this app: the plan (acceptStage, which
 * grades every stored lesson), the owner's practice preview (which grades in the
 * browser because it writes nothing), and the letters lesson's own isCorrect.
 * The plan has always ignored case, spacing and punctuation for English; the
 * other two compared raw strings, so a child who typed "hello" on the writing
 * card was told he was wrong when the answer was "Hello!". Every one of them now
 * calls this.
 *
 * English answers are compared on their words, not their punctuation: an order
 * card builds its sentence from tiles and the word bank carries no full stop.
 * Case, spacing and punctuation are ignored; the words and their order are not.
 * Arabic keeps its case-sensitive comparison.
 */
export function answersMatch(input) {
  const o = input || {};
  const expected = String(o.expected == null ? '' : o.expected);
  const answer = String(o.answer == null ? '' : o.answer);
  const normalize = (x) => {
    const v = x.normalize('NFC').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
    return o.caseLocale ? v.toLocaleLowerCase(o.caseLocale) : v;
  };
  const englishSkeleton = (x) =>
    x
      .normalize('NFC')
      .replace(/[’‘]/g, "'")
      .toLocaleLowerCase('en')
      .replace(/[.,!?;:،؛؟"'()\[\]…-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  if (o.language === 'en' && expected.toLocaleLowerCase('en') === 'yo-yo') {
    return /^yo(?:-| )?yo$/i.test(answer.normalize('NFC').trim());
  }
  const english = o.english === true || o.language === 'en';
  return english
    ? englishSkeleton(answer) === englishSkeleton(expected)
    : normalize(answer) === normalize(expected);
}

/**
 * The same rule as source text, for the iframe app, whose screens are built
 * from strings rather than imports. It is this function's own source, so the
 * two cannot say different things.
 */
export const ANSWER_RULE_JS = String(answersMatch);
