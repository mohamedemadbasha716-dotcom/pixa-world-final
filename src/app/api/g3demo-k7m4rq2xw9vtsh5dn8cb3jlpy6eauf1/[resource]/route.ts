import {GET as resource} from '@/app/api/english-adventure/[resource]/route';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * Serves lesson 1 of unit 1 to anyone who has this path, with no account and no
 * token, by answering as the QA harness does. It exists so the owner can open the
 * lesson on his phone. It must never run on production, and the whole route is
 * deleted before this branch is merged.
 */
const DEMO_LESSON = 'g3u1l1';
/** The units of the book's Grade 3 year that have a lesson page. */
const UNITS = new Set(['g3u1l1','g3u2l1','g3u3l1','g3u4l1','g3u5l1','g3u6l1','g3u7l1','g3u8l1','g3u9l1','g3u10l1','g3u11l1','g3u12l1']);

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
    url.searchParams.set('map', '1');
    url.searchParams.set('identity', '1');
    url.searchParams.set('lesson', UNITS.has(asked) ? asked : DEMO_LESSON);
  }
  const secret = process.env.PIXA_QA_UNLOCK === '1' ? process.env.PIXA_QA_UNLOCK_TOKEN || '' : '';
  const headers = new Headers(request.headers);
  headers.set('cookie', 'pixa-qa=' + secret);
  return resource(new Request(url.toString(), {headers, method: 'GET'}), {params: Promise.resolve({resource: name})});
}
