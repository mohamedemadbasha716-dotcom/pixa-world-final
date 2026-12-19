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
 * Only one line is ever audible: starting a new line, or calling stop(), cuts
 * the previous one. The lesson calls stop() whenever the child moves on, so the
 * guide can never hold a child who taps ahead.
 */

let currentAudio: HTMLAudioElement | null = null;
let currentToken = 0;

// iOS and Android only allow audio that a tap started. The first tap on the
// lesson unlocks one shared element; every later line reuses it, so a line can
// play after a stage change without a fresh gesture.
let sharedAudio: HTMLAudioElement | null = null;
let audioUnlocked = false;
const SILENT_WAV =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

/** Call from a real tap: unlocks playback for every later guide line. */
export function unlockGuideAudio() {
  if (typeof window === 'undefined' || audioUnlocked) return;
  try {
    sharedAudio = sharedAudio ?? new Audio();
    sharedAudio.src = SILENT_WAV;
    void sharedAudio.play().catch(() => {});
    audioUnlocked = true;
  } catch {
    /* device refuses; the device voice still works */
  }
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
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = 0.95;
    const voices = window.speechSynthesis.getVoices?.() ?? [];
    const match = voices.find((v) => v.lang?.toLowerCase().startsWith(locale.slice(0, 2).toLowerCase()));
    if (match) utterance.voice = match;
    utterance.onend = () => resolve(true);
    utterance.onerror = () => resolve(false);
    if (token !== currentToken) return resolve(false);
    window.speechSynthesis.speak(utterance);
    // If the device never reports back (some mobile browsers), do not hang.
    setTimeout(() => resolve(true), 8000);
  });
}

function playUrl(url: string, token: number): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  return new Promise((resolve) => {
    const audio = audioUnlocked && sharedAudio ? sharedAudio : new Audio();
    audio.src = url;
    currentAudio = audio;
    let settled = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      if (currentAudio === audio) currentAudio = null;
      resolve(ok);
    };
    audio.onended = () => done(true);
    audio.onerror = () => done(false);
    if (token !== currentToken) return done(false);
    audio.play().then(() => {
      // A very short clip can end before the promise resolves.
      if (audio.ended) done(true);
    }).catch(() => done(false));
    // Never hang a caller if the element stalls.
    setTimeout(() => done(!audio.paused), 15000);
  });
}

/** Speak the child's name in the device voice, between two recorded halves. */
export function speakChildName(name: string, locale: string): Promise<boolean> {
  return speakWithDevice(name, locale, currentToken);
}

async function speakThroughPipe(text: string, locale: string, token: number): Promise<boolean> {
  try {
    const lang = locale.slice(0, 2).toLowerCase();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`/api/tts?text=${encodeURIComponent(text)}&lang=${lang}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return false;
    const blob = await res.blob();
    if (!blob.size) return false;
    if (token !== currentToken) return false;
    return playUrl(URL.createObjectURL(blob), token);
  } catch {
    return false;
  }
}

/**
 * Speak one line. Resolves true when something actually played.
 * A new call cancels the previous line.
 */
export async function speakGuideLine(entry: GuideEntry, voiceLocale: string): Promise<boolean> {
  const token = (currentToken += 1);
  stopAll();
  const locale = entry.voiceLocale ?? voiceLocale;

  if (entry.audio) {
    if (await playUrl(entry.audio, token)) return true;
  }
  if (token !== currentToken) return false;
  if (await speakThroughPipe(entry.text, locale, token)) return true;
  if (token !== currentToken) return false;
  return speakWithDevice(entry.text, locale, token);
}

/** True while something is speaking, for the bubble's speaking indicator. */
export function isSpeaking(): boolean {
  if (typeof window === 'undefined') return false;
  if (currentAudio && !currentAudio.paused) return true;
  return Boolean(window.speechSynthesis?.speaking);
}
