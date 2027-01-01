import {teachingTasks} from '../src/lib/englishAdventure/teaching.server.ts';
import {teachingLessonIds} from '../src/lib/englishAdventure/teaching-data.ts';
let over12 = 0, over15 = 0, total = 0;
const worst: any[] = [];
for (const id of teachingLessonIds as readonly string[]) {
  for (const t of teachingTasks(id).flat()) {
    if (t.type !== 'word-order' || !Array.isArray(t.words)) continue;
    total++;
    const n = t.words.length;
    if (n > 12) over12++;
    if (n > 15) { over15++; if (worst.length < 6) worst.push({lesson: id, id: t.id, chips: n, words: t.words.slice(0, 6)}); }
  }
}
console.log('order cards:', total, 'over 12 chips:', over12, 'over 15:', over15);
console.log(JSON.stringify(worst, null, 1));
