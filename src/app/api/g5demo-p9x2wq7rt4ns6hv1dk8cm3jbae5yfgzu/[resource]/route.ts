import {GET as resource} from '@/app/api/english-adventure/[resource]/route';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * Serves lesson 1 of unit 1 to anyone who has this path, with no account and no
 * token, by answering as the QA harness does. It exists so the owner can open the
 * lesson on his phone. It must never run on production, and the whole route is
 * deleted before this branch is merged.
 */
const DEMO_LESSON = 'g5u1l1';
/** The twelve stations of map 1, which is Grade 1: the hand-written first lesson and the book's units 2 to 12. */
const UNITS = new Set(['g5u1l1','g5u2l1','g5u3l1','g5u4l1','g5u5l1','g5u6l1','g5u7l1','g5u8l1','g5u9l1','g5u10l1','g5u11l1','g5u12l1']);

export async function GET(request: Request, ctx: {params: Promise<{resource: string}>}) {
  if (process.env.VERCEL_ENV !== 'preview') return new Response('Not found', {status: 404});
  const url = new URL(request.url);
  const {resource: name} = await ctx.params;
  if (name === 'unlock') {
    // Sets the cookie for this browser only, so the lesson's own calls work.
    const secretValue = process.env.PIXA_QA_UNLOCK === '1' ? process.env.PIXA_QA_UNLOCK_TOKEN || '' : '';
    return new Response(null, {status: 204, headers: {'Set-Cookie': 'pixa-qa=' + secretValue + '; Path=/; SameSite=Lax', 'Cache-Control': 'no-store'}});
  }
  if (name === 'play') {
    const asked = url.searchParams.get('lesson') || DEMO_LESSON;
    url.searchParams.set('practice', '1');
    url.searchParams.set('map', '5');
    url.searchParams.set('identity', '1');
    url.searchParams.set('lesson', UNITS.has(asked) ? asked : DEMO_LESSON);
  }
  const secret = process.env.PIXA_QA_UNLOCK === '1' ? process.env.PIXA_QA_UNLOCK_TOKEN || '' : '';
  const headers = new Headers(request.headers);
  headers.set('cookie', 'pixa-qa=' + secret);
  const answer = await resource(new Request(url.toString(), {headers, method: 'GET'}), {params: Promise.resolve({resource: name})});
  // The lesson's own calls come from the child's browser, not from this route. Hand the
  // browser the same cookie on the way out, or the play app cannot bootstrap and every
  // station answers «المحطة مش متاحة». This route 404s anywhere but a preview build, so
  // the cookie cannot leave preview.
  if (!secret) return answer;
  const out = new Response(answer.body, answer);
  out.headers.set('Set-Cookie', 'pixa-qa=' + secret + '; Path=/; SameSite=Lax');
  return out;
}
