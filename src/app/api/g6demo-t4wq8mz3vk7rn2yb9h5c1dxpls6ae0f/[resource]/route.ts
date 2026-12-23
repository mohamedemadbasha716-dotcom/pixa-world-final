import {GET as resource} from '@/app/api/english-adventure/[resource]/route';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * Grade 6's map, «أرض الكنوز»: the twelve units of the ministry's Grade 6 English
 * book, each pin opening the book's own unit. It answers as the QA harness does, so
 * the owner can walk the map on his phone with no account; it must never run on
 * production, and the whole route is deleted before this branch is merged.
 *
 * `play` serves the app's own map screen for map 6, not a copy of it: the pins a
 * reviewer taps here are the pins a child gets, and the lesson a pin opens is the
 * lesson endpoint's own answer for that unit.
 */
const DEMO_LESSON = 'g6u1l1';
/** The twelve units of Grade 6, in the book's order, term 1 then term 2. */
const UNITS = new Set(['g6u1l1','g6u2l1','g6u3l1','g6u4l1','g6u5l1','g6u6l1','g6u7l1','g6u8l1','g6u9l1','g6u10l1','g6u11l1','g6u12l1']);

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
    // A lesson id in the query opens that unit; with none, the map screen itself.
    const asked = url.searchParams.get('lesson') || '';
    url.searchParams.set('practice', '1');
    url.searchParams.set('map', '6');
    if (asked) {
      url.searchParams.set('identity', '1');
      url.searchParams.set('lesson', UNITS.has(asked) ? asked : DEMO_LESSON);
    }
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
