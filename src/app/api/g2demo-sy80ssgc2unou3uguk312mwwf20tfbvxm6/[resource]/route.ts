import {GET as resource} from '@/app/api/english-adventure/[resource]/route';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * Serves Grade 2 unit 1 to anyone who has this path, with no account and no
 * token, by answering as the QA harness does. It exists so the owner can open
 * the unit on his phone. It must never run on production, and the whole route is
 * deleted before this branch is merged.
 */
const DEMO_LESSON = 'g2u1l1';
/** The twelve units of the book's Grade 2 year. A pin names its own unit. */
const UNITS = new Set(['g2u1l1','g2u2l1','g2u3l1','g2u4l1','g2u5l1','g2u6l1','g2u7l1','g2u8l1','g2u9l1','g2u10l1','g2u11l1','g2u12l1']);

export async function GET(request: Request, ctx: {params: Promise<{resource: string}>}) {
  if (process.env.VERCEL_ENV !== 'preview') return new Response('Not found', {status: 404});
  const url = new URL(request.url);
  const {resource: name} = await ctx.params;
  if (name === 'unlock') {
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
