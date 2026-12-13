import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { identity, safeMutation, errorStatus } from '@/lib/englishAdventure/server';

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
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anonKey) throw new Error('configuration_unavailable');

    const origin = `https://${request.headers.get('host')}`;
    const anon = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await anon.auth.resetPasswordForEmail(email, {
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
