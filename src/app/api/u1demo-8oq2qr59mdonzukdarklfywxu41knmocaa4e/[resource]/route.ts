import {GET as resource} from '@/app/api/english-adventure/[resource]/route';

/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * Serves lesson 1 of unit 1 to anyone who has this path, with no account and no
 * token, by answering as the QA harness does. It exists so the owner can open the
 * lesson on his phone. It must never run on production, and the whole route is
 * deleted before this branch is merged.
 */
const DEMO_LESSON = 'u1l1';

export async function GET(request: Request, ctx: {params: Promise<{resource: string}>}) {
  if (process.env.VERCEL_ENV !== 'preview') return new Response('Not found', {status: 404});
  const url = new URL(request.url);
  const {resource: name} = await ctx.params;
  if (name === 'play') {
    url.searchParams.set('practice', '1');
    url.searchParams.set('map', '1');
    url.searchParams.set('identity', '1');
    url.searchParams.set('lesson', DEMO_LESSON);
  }
  const secret = process.env.PIXA_QA_UNLOCK === '1' ? process.env.PIXA_QA_UNLOCK_TOKEN || '' : '';
  const headers = new Headers(request.headers);
  headers.set('cookie', 'pixa-qa=' + secret);
  return resource(new Request(url.toString(), {headers, method: 'GET'}), {params: Promise.resolve({resource: name})});
}
