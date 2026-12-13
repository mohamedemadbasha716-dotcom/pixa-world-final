import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  Vary: 'Cookie',
  'X-Content-Type-Options': 'nosniff',
};

// Always the same answer: the caller must not learn whether an address has an
// account, whether the mailer is configured, or whether a rate limit stopped it.
const SAME_ANSWER = { ok: true };

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return false;
  try {
    const parsed = new URL(origin);
    return parsed.host === host && (parsed.protocol === 'http:' || parsed.protocol === 'https:');
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request)) {
      return NextResponse.json(SAME_ANSWER, { headers: privateHeaders });
    }

    const body = await request.json().catch(() => null);
    const raw = typeof body?.email === 'string' ? body.email : '';
    const email = raw.trim().toLowerCase();

    if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(SAME_ANSWER, { headers: privateHeaders });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !anonKey || !serviceKey) {
      console.error('[reset] supabase env missing');
      return NextResponse.json(SAME_ANSWER, { headers: privateHeaders });
    }

    const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 64);

    // Per-email and per-IP window, checked and recorded atomically in the database.
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: allowed, error: limitError } = await admin.rpc('pixa_reset_request_allow', {
      p_email: email,
      p_ip: ip,
    });
    if (limitError) {
      console.error('[reset] rate limit check failed', limitError.message);
      return NextResponse.json(SAME_ANSWER, { headers: privateHeaders });
    }
    if (allowed !== true) {
      // Quietly drop it. The caller sees the same confirmation as a real send.
      return NextResponse.json(SAME_ANSWER, { headers: privateHeaders });
    }

    const origin = `https://${request.headers.get('host')}`;
    const anon = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await anon.auth.resetPasswordForEmail(email, {
      redirectTo: `${origin}/reset-password`,
    });
    if (error) {
      // A missing account is not an error worth surfacing; log and move on.
      console.error('[reset] send failed', error.message);
    }
  } catch (error) {
    console.error('[reset] unexpected', error);
  }

  return NextResponse.json(SAME_ANSWER, { headers: privateHeaders });
}
