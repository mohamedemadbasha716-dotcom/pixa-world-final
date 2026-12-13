import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { identity, safeMutation, errorStatus } from '@/lib/englishAdventure/server';
import { recoveryClient } from '@/lib/recoveryClient';

export const runtime = 'nodejs';

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  Vary: 'Cookie, Authorization',
  'X-Content-Type-Options': 'nosniff',
};

// Owner-only: send the same recovery email the user could request themselves,
// for an account the owner is looking at in the dashboard.
export async function POST(request: Request) {
  try {
    safeMutation(request);
    const { actor } = await identity(request);
    if (!actor.isAdmin) throw new Error('forbidden');

    const body = await request.json().catch(() => null);
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'bad_email' }, { status: 400, headers: privateHeaders });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !serviceKey) throw new Error('configuration_unavailable');

    // Same per-email and per-IP window as the public route, so the dashboard
    // cannot be used to mail-bomb an address.
    const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 64);
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: allowed } = await admin.rpc('pixa_reset_request_allow', { p_email: email, p_ip: ip });
    if (allowed !== true) {
      return NextResponse.json({ error: 'rate_limited' }, { status: 429, headers: privateHeaders });
    }

    const origin = `https://${request.headers.get('host')}`;
    const { error } = await recoveryClient().auth.resetPasswordForEmail(email, {
      redirectTo: `${origin}/reset-password`,
    });
    if (error) {
      console.error('[admin-reset] send failed', error.message);
      return NextResponse.json({ error: 'send_failed' }, { status: 502, headers: privateHeaders });
    }

    return NextResponse.json({ ok: true }, { headers: privateHeaders });
  } catch (error) {
    const status = errorStatus(error);
    return NextResponse.json({ error: status === 403 ? 'forbidden' : 'unavailable' }, { status, headers: privateHeaders });
  }
}
