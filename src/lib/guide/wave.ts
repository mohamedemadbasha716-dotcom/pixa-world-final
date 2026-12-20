'use client';

/**
 * The shape of the take that is actually playing.
 *
 * The wave around Leo is not a canned animation: it reads the recorded take's
 * own loudness, sampled from the file, and follows the audio element's clock.
 * When nothing is playing, or the take is missing and therefore silent, the
 * wave is still.
 */

type Envelope = { rms: Float32Array; duration: number };

const cache = new Map<string, Envelope | null>();
const pending = new Map<string, Promise<Envelope | null>>();

function ctxCtor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

async function decode(url: string): Promise<Envelope | null> {
  const Ctor = ctxCtor();
  if (!Ctor) return null;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const bytes = await res.arrayBuffer();
    const ctx = new Ctor();
    const buffer = await ctx.decodeAudioData(bytes.slice(0));
    const data = buffer.getChannelData(0);
    const windows = 72;
    const size = Math.max(1, Math.floor(data.length / windows));
    const rms = new Float32Array(windows);
    let peak = 0;
    for (let w = 0; w < windows; w += 1) {
      let sum = 0;
      const start = w * size;
      const end = Math.min(data.length, start + size);
      for (let i = start; i < end; i += 1) sum += data[i] * data[i];
      const value = Math.sqrt(sum / Math.max(1, end - start));
      rms[w] = value;
      if (value > peak) peak = value;
    }
    if (peak > 0) for (let w = 0; w < windows; w += 1) rms[w] = rms[w] / peak;
    void ctx.close();
    return { rms, duration: buffer.duration };
  } catch {
    return null;
  }
}

/** The envelope of a take, decoded once and kept. */
export function envelopeFor(url: string): Promise<Envelope | null> {
  if (cache.has(url)) return Promise.resolve(cache.get(url) ?? null);
  const existing = pending.get(url);
  if (existing) return existing;
  const job = decode(url).then((env) => {
    cache.set(url, env);
    pending.delete(url);
    return env;
  });
  pending.set(url, job);
  return job;
}

/** Loudness of the take at a moment, 0..1. */
export function levelAt(env: Envelope | null, time: number): number {
  if (!env || !env.rms.length) return 0;
  const at = Math.max(0, Math.min(env.rms.length - 1, Math.floor((time / Math.max(0.01, env.duration)) * env.rms.length)));
  return env.rms[at] ?? 0;
}

/** The media element that is speaking right now, if any. */
export function currentTake(): { src: string; time: number } | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { __pixaGuideEl?: HTMLAudioElement; __pixaTakeEl?: HTMLAudioElement };
  const els = [w.__pixaGuideEl, w.__pixaTakeEl];
  for (const el of els) {
    if (!el || el.paused || el.ended) continue;
    const src = el.currentSrc || el.src;
    if (!src) continue;
    return { src, time: el.currentTime };
  }
  return null;
}
