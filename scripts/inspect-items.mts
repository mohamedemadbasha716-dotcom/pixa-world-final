import {teachingItemsFor, teachingLessonIds} from '../src/lib/englishAdventure/teaching-data';
const ids = process.argv.slice(2);
for (const id of ids) {
  const items = teachingItemsFor(id);
  const kinds: Record<string, number> = {};
  let sentenceLike = 0, kindless = 0;
  for (const it of items) {
    const k = String((it as any).kind || '(none)');
    kinds[k] = (kinds[k] || 0) + 1;
    if (/\s/.test(String(it.text).trim())) sentenceLike++;
    if (!(it as any).kind) kindless++;
  }
  console.log(id, 'items=' + items.length, JSON.stringify(kinds), 'multiword=' + sentenceLike, 'kindless=' + kindless);
  console.log('  sample:', JSON.stringify(items.slice(0, 3)));
}
