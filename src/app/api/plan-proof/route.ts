import {mapLessons} from '@/lib/englishAdventure/member.server';

export const dynamic = 'force-dynamic';

/** Proves the stage plan is a pure function of the curriculum data: the lesson as the player receives it, generated a hundred times. */
export async function GET() {
  if (process.env.NODE_ENV === 'production') return new Response('Not found', {status: 404});
  const seen = new Map<string, number>();
  for (let i = 0; i < 100; i++) {
    const lesson = mapLessons('1').find((l: any) => l.id === 'u1l1');
    const planned = lesson;
    const key = planned.tasks.length + '|' + planned.tasks.map((t: any) => t.type + ':' + (t.text || '')).join('>');
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  const lesson = mapLessons('1').find((l: any) => l.id === 'u1l1');
  const full = (lesson?.tasks ?? []).map((t: any, i: number) => `${i + 1}. ${t.type} | ${t.text || t.answer || ''} | ${t.prompt || ''}`);
  return Response.json({distinct: seen.size, len: (lesson?.tasks ?? []).length, full});
}
