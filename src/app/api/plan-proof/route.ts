import {mapLessons} from '@/lib/englishAdventure/member.server';
import {withTeaching} from '@/lib/englishAdventure/teaching.server';

export const dynamic = 'force-dynamic';

/** TEMPORARY: proves the stage plan is a pure function of the curriculum data. */
export async function GET() {
  if (process.env.NODE_ENV === 'production') return new Response('Not found', {status: 404});
  const seen = new Map<string, number>();
  for (let i = 0; i < 100; i++) {
    const lesson = mapLessons('1').find((l: any) => l.id === 'u1l1');
    const planned = withTeaching(lesson);
    const key = planned.tasks.length + '|' + planned.tasks.map((t: any) => t.type + ':' + (t.text || '')).join('>');
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return Response.json({distinct: seen.size, plans: [...seen.entries()].map(([k, n]) => ({n, len: k.split('|')[0], head: k.slice(0, 200)}))});
}
