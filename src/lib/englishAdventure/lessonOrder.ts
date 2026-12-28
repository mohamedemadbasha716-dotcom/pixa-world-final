/**
 * The order a word is taught in, applied to a lesson's tasks.
 *
 * He set the order: hear the word and its meaning, then choose it so the child sees
 * its shape, then say it, then write it. The generated block already does that, but
 * a hand-written lesson can put a choose card before the card that introduces the
 * word (u1l1 opens on "Hello!" without ever saying it), and it can carry a second
 * choose for a word that was already chosen.
 *
 * This pass fixes both from the lesson's own tasks, so the player and the plan that
 * grades it see one order: a word is chosen once, and its choose card follows the
 * say-and-mean card of that same word. Nothing else moves.
 */
const key = (t: any) => String(t?.text ?? t?.answer ?? '').trim().toLowerCase();
const isChoose = (t: any) => t?.type === 'word-use';
const isTeach = (t: any) => t?.type === 'word-teach';

export function applyWordOrder<T extends {tasks: any[]}>(lesson: T): T {
  const tasks: any[] = [...(lesson.tasks || [])];
  if (!tasks.length) return lesson;

  // A choose card that appears before its word waits for that word: it is dropped here, and
  // because it was dropped it must not also claim the word's one choose slot. The dedupe and
  // this rule used to run in that order, so a choose for the opening word - which the lesson
  // lists before its own word card - was dropped twice over and the word lost its card.
  const kept = tasks.filter((t: any) => {
    if (!isChoose(t)) return true;
    const k = key(t);
    if (!k) return true;
    const teachAt = tasks.findIndex((x: any) => isTeach(x) && key(x) === k);
    return teachAt < 0 || teachAt < tasks.indexOf(t);
  });
  const chosen = new Set<string>();
  const one = kept.filter((t: any) => {
    if (!isChoose(t)) return true;
    const k = key(t);
    if (!k) return true;
    if (chosen.has(k)) return false;
    chosen.add(k);
    return true;
  });

  const out: any[] = [];
  for (const t of one) {
    if (isChoose(t)) {
      const k = key(t);
      const mine = one.indexOf(t);
      const teachAt = one.findIndex((x: any) => isTeach(x) && key(x) === k);
      // The word is introduced later in the lesson: this card waits for that card.
      if (teachAt > mine) continue;
    }
    out.push(t);
    // No hoisting: a choose card keeps the place the lesson gives it. The generated order is
    // now word, writing, choosing, saying - his four cards - and pulling the choose up to the
    // word card would put it before the writing card he drew second. A choose that appears
    // before its word is still dropped above, which is the case this pass existed for.
  }
  return {...lesson, tasks: out};
}
