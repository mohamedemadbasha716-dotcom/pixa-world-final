'use client';

import type { GuideEntry } from './script';

/**
 * Speaks a guide line.
 *
 * Order of preference, per line:
 *   1. a recorded take, when the entry carries `audio` (drop-in, no code change);
 *   2. the platform's own TTS pipe, /api/tts;
 *   3. the device voice (speechSynthesis), which is what the lesson already
 *      uses for pronunciation.
 *
 * Autoplay. Browsers refuse sound that no gesture started. The guide asks to
 * speak the moment a stage begins and reports back when the browser blocks it,
 * so the lesson can retry the same line on the first touch anywhere on the
 * page. Every line shares ONE audio element: the gesture that opens it opens it
 * for the whole session, so no line after the first one needs a tap - never on
 * the character, never on the speaker.
 *
 * Only one line is ever audible: starting a new line, or calling stop(), cuts
 * the previous one.
 */

/** What happened when the guide tried to speak. */
export type GuidePlayResult = 'played' | 'blocked' | 'failed';

let currentAudio: HTMLAudioElement | null = null;
let currentToken = 0;

// One element for every line, so a gesture that lets it play once lets every
// later line play without another.
let sharedAudio: HTMLAudioElement | null = null;
let audioUnlocked = false;
const SILENT_WAV =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

function guideAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudio) {
    const el = new Audio();
    el.preload = 'auto';
    el.setAttribute('playsinline', 'true');
    // The audio engine keeps its own "blocked clip" queue for one-shot sounds.
    // The guide retries its own lines, so it stays out of that queue.
    el.dataset.pixaGuide = '1';
    sharedAudio = el;
    (window as unknown as { __pixaGuideEl?: HTMLAudioElement }).__pixaGuideEl = el;
  }
  return sharedAudio;
}

/** True once a real tap has opened playback for this page. */
export function isGuideAudioUnlocked(): boolean {
  return audioUnlocked;
}

/**
 * Call from inside a real tap: opens playback for every later guide line on
 * this page. Safe to call more than once.
 */
export function unlockGuideAudio() {
  const el = guideAudio();
  if (!el) return;
  audioUnlocked = true;
  // A single silent frame played inside the gesture is what iOS needs; after
  // that the same element may play any source without another tap.
  if (currentAudio && !currentAudio.paused) return;
  try {
    el.src = SILENT_WAV;
    const started = el.play();
    if (started && typeof started.catch === 'function') started.catch(() => {});
  } catch {
    /* the device voice still works */
  }
}

// The lesson's own pronunciation uses `new Audio(...)`, which is never in the
// document, so querySelectorAll cannot see it. Track every element the page
// plays instead.
const knownMedia = new Set<HTMLMediaElement>();
function trackMedia() {
  if (typeof window === 'undefined') return;
  const proto = window.HTMLMediaElement?.prototype as (HTMLMediaElement & { __pixaGuideTracked?: boolean }) | undefined;
  if (!proto || proto.__pixaGuideTracked) return;
  proto.__pixaGuideTracked = true;
  const play = proto.play;
  proto.play = function patchedPlay(this: HTMLMediaElement) {
    try {
      if (knownMedia.size > 40) knownMedia.clear();
      knownMedia.add(this);
    } catch {
      /* tracking is best effort */
    }
    return play.call(this);
  };
}

// Install at import time: the lesson's pronunciation can start before the guide
// ever asks who else is playing, and an element played before the patch exists
// would never be tracked.
trackMedia();

/**
 * A sound the guide should wait for: a one-shot take, not the lesson's music.
 * The music loops for the whole lesson, so counting it as "still playing" made
 * every wait run to its limit - the child heard the letter, then silence, then
 * the next sentence.
 */
function isOneShotSound(a: HTMLMediaElement): boolean {
  if (a.paused || a.ended || a.loop) return false;
  // A take that never loaded - a missing file, a dropped request - reports
  // itself as playing and never ends, so every wait would run to its limit and
  // the child would hear silence between two lines.
  if (a.error) return false;
  return a.readyState > 0;
}

function stopAll() {
  if (typeof window === 'undefined') return;
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      /* already gone */
    }
    currentAudio = null;
  }
  if (window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* not supported */
    }
  }
}

export function stopGuide() {
  currentToken += 1;
  stopAll();
}

function speakWithDevice(text: string, locale: string, token: number): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return resolve(false);
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = 0.95;
    const voices = synth.getVoices?.() ?? [];
    const match = voices.find((v) => v.lang?.toLowerCase().startsWith(locale.slice(0, 2).toLowerCase()));
    if (match) utterance.voice = match;
    let settled = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };
    utterance.onend = () => done(true);
    utterance.onerror = () => done(false);
    if (token !== currentToken) return done(false);
    try {
      synth.speak(utterance);
    } catch {
      return done(false);
    }
    // A blocked device voice never reports back at all: catch that early.
    setTimeout(() => {
      if (!synth.speaking && !synth.pending) done(false);
    }, 800);
    // Some mobile browsers never fire onend; do not hang the caller for long.
    setTimeout(() => done(true), 1500);
  });
}

function playUrl(url: string, token: number): Promise<GuidePlayResult> {
  if (typeof window === 'undefined') return Promise.resolve('failed');
  const audio = guideAudio();
  if (!audio) return Promise.resolve('failed');
  return new Promise((resolve) => {
    audio.src = url;
    currentAudio = audio;
    let settled = false;
    const done = (result: GuidePlayResult) => {
      if (settled) return;
      settled = true;
      if (currentAudio === audio) currentAudio = null;
      resolve(result);
    };
    audio.onended = () => done('played');
    audio.onerror = () => {
      // Leave nothing behind that still looks like it is playing.
      try {
        audio.pause();
      } catch {
        /* already stopped */
      }
      done('failed');
    };
    if (token !== currentToken) return done('failed');
    let started: Promise<void> | void;
    try {
      started = audio.play();
    } catch {
      return done('failed');
    }
    if (started && typeof started.then === 'function') {
      started
        .then(() => {
          audioUnlocked = true;
          // A very short clip can end before the promise resolves.
          if (audio.ended) done('played');
        })
        .catch((err: DOMException) => {
          done(err?.name === 'NotAllowedError' ? 'blocked' : 'failed');
        });
    }
    // Never hang a caller if the element stalls.
    // A missing or failed take must cost a second, not fifteen: the card moves on.
    setTimeout(() => done(audio.paused ? 'blocked' : 'played'), 1500);
  });
}

/**
 * Warm recorded takes into the browser's cache before the stage that says them
 * opens. The shared element fetches a new source on every line, so a cold take
 * is a moment of silence at the start of a stage; this removes it.
 */
export function preloadGuideTakes(urls: string[]) {
  if (typeof window === 'undefined') return;
  for (const url of urls) {
    try {
      const el = new Audio();
      el.preload = 'auto';
      el.dataset.pixaGuidePreload = '1';
      el.src = url;
      el.load();
    } catch {
      /* warming is best effort */
    }
  }
}

/** Speak the child's name in the device voice, between two recorded halves. */
export function speakChildName(name: string, locale: string): Promise<boolean> {
  return speakWithDevice(name, locale, currentToken);
}

async function speakThroughPipe(text: string, locale: string, token: number): Promise<GuidePlayResult> {
  try {
    const lang = locale.slice(0, 2).toLowerCase();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`/api/tts?text=${encodeURIComponent(text)}&lang=${lang}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return 'failed';
    const blob = await res.blob();
    if (!blob.size) return 'failed';
    if (token !== currentToken) return 'failed';
    return await playUrl(URL.createObjectURL(blob), token);
  } catch {
    return 'failed';
  }
}

/**
 * Speak one line. Resolves when the line finishes, with what happened.
 * A new call cancels the previous line.
 */
export async function speakGuideLine(entry: GuideEntry, voiceLocale: string): Promise<GuidePlayResult> {
  const token = (currentToken += 1);
  stopAll();
  const locale = entry.voiceLocale ?? voiceLocale;

  if (entry.audio) {
    const recorded = await playUrl(entry.audio, token);
    // Blocked is not a fallback case: every route is blocked the same way, and
    // the lesson retries this exact line on the first tap.
    if (recorded === 'played' || recorded === 'blocked') return recorded;
  }
  if (token !== currentToken) return 'failed';
  if (entry.audioFallback) {
    const fallback = await playUrl(entry.audioFallback, token);
    if (fallback === 'played' || fallback === 'blocked') return fallback;
  }
  if (token !== currentToken) return 'failed';
  if (entry.recordedOnly) return 'failed';
  const piped = await speakThroughPipe(entry.text, locale, token);
  if (piped === 'played' || piped === 'blocked') return piped;
  if (token !== currentToken) return 'failed';
  const device = await speakWithDevice(entry.text, locale, token);
  return device ? 'played' : 'failed';
}

/**
 * Let another sound be heard. When the lesson plays the letter or the word
 * itself, Leo holds his line instead of talking over it, and carries on from
 * where he stopped as soon as the other sound is done. Nothing is lost and
 * nothing overlaps.
 */
export function holdGuideForOtherSound(maxMs = 12000) {
  if (typeof window === 'undefined') return;
  const el = currentAudio;
  if (!el || el.paused || el.ended) return;
  trackMedia();
  const others = () =>
    Boolean(window.speechSynthesis?.speaking) ||
    // currentTime is still 0 in the instant after play() resolves, so the test
    // must not depend on it: an element that is playing but not yet advanced
    // would be missed and Leo would talk over it.
    Array.from(knownMedia).some((a) => a !== el && isOneShotSound(a));
  if (!others()) return;
  try {
    el.pause();
  } catch {
    return;
  }
  const startedAt = Date.now();
  const timer = window.setInterval(() => {
    const stillBusy = others();
    if (stillBusy && Date.now() - startedAt < maxMs) return;
    window.clearInterval(timer);
    if (currentAudio === el && el.paused) {
      const resumed = el.play();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
  }, 200);
}

/**
 * Wait until no other sound is audible (the lesson's own pronunciation, or the
 * device voice), so the next guide line starts after it instead of on top of it.
 */
export function waitForOtherSound(maxMs = 8000): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve();
    const startedAt = Date.now();
    const busy = () =>
      Boolean(window.speechSynthesis?.speaking) ||
      Array.from(knownMedia).some(isOneShotSound);
    const tick = () => {
      if (!busy() || Date.now() - startedAt > maxMs) return resolve();
      setTimeout(tick, 150);
    };
    setTimeout(tick, 250);
  });
}

/** True while something is speaking, for the bubble's speaking indicator. */
export function isSpeaking(): boolean {
  if (typeof window === 'undefined') return false;
  if (currentAudio && !currentAudio.paused) return true;
  return Boolean(window.speechSynthesis?.speaking);
}
