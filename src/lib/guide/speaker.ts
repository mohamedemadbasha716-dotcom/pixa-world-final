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

async function playUrl(url: string, token: number): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    const audio = new Audio(url);
    currentAudio = audio;
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
    };
    if (token !== currentToken) return false;
    await audio.play();
    return true;
  } catch {
    return false;
  }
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
