import {allLessons} from '../src/lib/englishAdventure/curriculum.server.js';
const ids = ['g6u12l1','g6u1l1','g1u1l1','g5u3l1'];
for (const id of ids) {
  const l: any = (allLessons as any[]).find((x: any) => x.id === id);
  console.log(id, l ? 'vocab=' + JSON.stringify((l.vocab || []).slice(0, 8)) + ' n=' + (l.vocab || []).length : 'NOT FOUND');
}
