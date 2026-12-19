import { NextRequest, NextResponse, after } from 'next/server';
import { trackAudioBytes } from '@/lib/usageTracking';

export const runtime = 'edge';

// Per-instance burst cap. Edge instances are ephemeral, so this limits bursts per
// instance; it is not a global quota. Cross-site use is blocked by the fetch-site
// check below and by the absence of any CORS grant.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 30;
const hits = new Map<string, { count: number; reset: number }>();

function limited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

const AUDIO_HEADERS: Record<string, string> = {
  'Content-Type': 'audio/mpeg',
  'Cache-Control': 'public, max-age=31536000, immutable',
};

export async function GET(req: NextRequest) {
  // Same-origin only. Our pages (fetch and media elements) send Sec-Fetch-Site:
  // same-origin; direct navigation sends none. Cross-site embeds are refused.
  const secFetchSite = req.headers.get('sec-fetch-site');
  if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'none') {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (limited(ip)) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  const { searchParams } = new URL(req.url);
  const text = searchParams.get('text');
  const debug = searchParams.get('usage_debug') === '1';
  const requested = (searchParams.get('lang') || '').toLowerCase();
  const lang = requested === 'es' ? 'es' : requested === 'ar' ? 'ar' : 'de';

  if (!text) {
    return NextResponse.json({ error: 'No text' }, { status: 400 });
  }
  if (text.length > 200) {
    return NextResponse.json({ error: 'Text too long' }, { status: 400 });
  }

  const encodedText = encodeURIComponent(text);

  // 🎯 StreamElements. German is the site's main recorded voice (Hans).
  // Spanish asks for Spanish voices in order; if the provider has none, the caller falls back.
  const VOICES: Record<string, string[]> = {
    de: ['Hans'],
    es: ['Enrique', 'Penelope', 'Miguel', 'Conchita'],
    // Arabic guide voice for the lesson character. Falls through to the device
    // voice on the client when the provider has no Arabic voice available.
    ar: ['Zeina'],
  };
  try {
    for (const voice of VOICES[lang] ?? VOICES.de) {
      const url = `https://api.streamelements.com/kappa/v2/speech?voice=${voice}&text=${encodedText}`;

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'audio/mpeg,audio/*;q=0.9,*/*;q=0.8',
          'Referer': 'https://streamelements.com/',
        },
      });

      if (response.ok) {
        const buffer = await response.arrayBuffer();
        if (debug) {
          const tracked = await trackAudioBytes(buffer.byteLength);
          return new NextResponse(buffer, { status: 200, headers: { ...AUDIO_HEADERS, 'x-usage-track': tracked, 'Cache-Control': 'no-store' } });
        }
        after(async () => { await trackAudioBytes(buffer.byteLength); });
        return new NextResponse(buffer, { status: 200, headers: AUDIO_HEADERS });
      }
    }
  } catch (e) {
    console.error('StreamElements failed:', e);
  }

  // Fallback: TikTok TTS - de_002 (راجل ألماني)
  try {
    const response = await fetch('https://tiktok-tts.weilnet.workers.dev/api/generation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: text,
        voice: lang === 'es' ? 'es_002' : 'de_002',
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.data) {
        const binaryString = atob(data.data);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }

        if (debug) {
          const tracked = await trackAudioBytes(bytes.byteLength);
          return new NextResponse(bytes, { status: 200, headers: { ...AUDIO_HEADERS, 'x-usage-track': tracked, 'Cache-Control': 'no-store' } });
        }
        after(async () => { await trackAudioBytes(bytes.byteLength); });
        return new NextResponse(bytes, { status: 200, headers: AUDIO_HEADERS });
      }
    }
  } catch (e) {
    console.error('TikTok failed:', e);
  }

  return NextResponse.json({ error: 'All TTS failed' }, { status: 500 });
}
