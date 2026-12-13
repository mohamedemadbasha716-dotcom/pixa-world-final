// Early-warning egress counter (plan 48165905). Records bytes of audio served.
// Never throws: audio serving must not depend on the tracker. Failures are
// logged so a broken counter is visible instead of silently reading zero.
// Uses the public publishable key - pixa_usage_track is increment-only and
// reads nothing. Plain fetch, not supabase-js: this runs inside edge routes
// where a short-lived client is more machinery than the call needs.
export async function trackAudioBytes(bytes: number): Promise<string> {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      console.error('[usage] missing supabase env', { url: !!url, key: !!key });
      return 'no-env';
    }
    if (!Number.isFinite(bytes) || bytes <= 0) return 'skip';

    const res = await fetch(`${url}/rest/v1/rpc/pixa_usage_track`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        apikey: key,
        authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({ p_bytes: bytes }),
      cache: 'no-store',
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.error('[usage] pixa_usage_track failed', res.status, text.slice(0, 200));
      return `err-${res.status}`;
    }
    return 'ok';
  } catch (error) {
    console.error('[usage] pixa_usage_track threw', error);
    return 'threw';
  }
}
