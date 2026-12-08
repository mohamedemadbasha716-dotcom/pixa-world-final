export const dynamic = 'force-dynamic';
export function GET() {
  return Response.json({ deployment: process.env.VERCEL_URL ?? null, commit: process.env.VERCEL_GIT_COMMIT_SHA ?? null, env: process.env.VERCEL_ENV ?? null, served_at: new Date().toISOString() }, { headers: { 'cache-control': 'no-store' } });
}
