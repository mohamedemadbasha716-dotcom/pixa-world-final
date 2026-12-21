/**
 * PREVIEW DEMO DOOR - delete before merge.
 *
 * One lesson, full screen, no map, no account screen, no link back into the app.
 * It answers with the demo page and sets the QA cookie for this browser only, so
 * the lesson's own calls work without the owner having to carry a token.
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  if (process.env.VERCEL_ENV !== 'preview') return new Response('Not found', {status: 404});
  const secret = process.env.PIXA_QA_UNLOCK === '1' ? process.env.PIXA_QA_UNLOCK_TOKEN || '' : '';
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><title>Unit 1 lesson 1</title><style>html,body{margin:0;height:100%;background:#020617}iframe{width:100%;height:100%;border:0;background:transparent}</style></head><body><iframe title="Unit 1 lesson 1" src="/api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/play" allow="autoplay; microphone"></iframe></body></html>`;
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Set-Cookie': 'pixa-qa=' + secret + '; Path=/; SameSite=Lax',
      'Cache-Control': 'no-store',
    },
  });
}
