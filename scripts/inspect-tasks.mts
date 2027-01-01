import {teachingTasks} from '../src/lib/englishAdventure/teaching.server.ts';
const ids = process.argv.slice(2);
for (const id of ids) {
  const flat = teachingTasks(id).flat();
  const byType: Record<string, number> = {};
  let wordTypeWithSentence = 0, dirtyChips = 0;
  const samples: any[] = [];
  for (const t of flat) {
    byType[t.type] = (byType[t.type] || 0) + 1;
    if (/^word-(write|speech|teach)$/.test(t.type) && /\s/.test(String(t.text || '').trim())) wordTypeWithSentence++;
    if (t.type === 'word-order' && Array.isArray(t.words)) {
      const bad = t.words.filter((w: string) => /["'“”‘’,;:!?]/.test(w));
      if (bad.length) { dirtyChips++; if (samples.length < 4) samples.push({id: t.id, bad, words: t.words}); }
    }
  }
  console.log(id, 'tasks=' + flat.length, 'wordTypeWithSentence=' + wordTypeWithSentence, 'orderCardsWithPunctuatedChips=' + dirtyChips);
  if (samples.length) console.log('  ', JSON.stringify(samples));
}
