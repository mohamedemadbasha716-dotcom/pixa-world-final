import {NextResponse} from 'next/server';

/**
 * QA only: mint the cookie that lets the embedded player open a locked lesson in
 * practice mode. 404 unless the deployment sets PIXA_QA_UNLOCK=1 and the token in
 * the query matches PIXA_QA_UNLOCK_TOKEN, so it cannot be reached by a guess and
 * does not exist on a build that has no flag.
 */
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const flag = process.env.PIXA_QA_UNLOCK;
  const secret = process.env.PIXA_QA_UNLOCK_TOKEN;
  const token = url.searchParams.get('token') || '';
  const lesson = url.searchParams.get('lesson') || 'family';
  if (flag !== '1' || !secret || token !== secret) return new NextResponse('Not found', {status: 404});
  const target = new URL(`/qa-lesson?lesson=${encodeURIComponent(lesson)}`, url.origin);
  const response = NextResponse.redirect(target);
  response.cookies.set('pixa-qa', token, {httpOnly: true, sameSite: 'lax', path: '/', maxAge: 3600});
  return response;
}
