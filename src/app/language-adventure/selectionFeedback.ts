'use client';
import type { MouseEvent } from 'react';
let context: AudioContext | undefined;
/** Short local UI sound, only after an enabled selection-screen control is clicked. */
export function selectionFeedback(event: MouseEvent<HTMLElement>) {
  const element = event.target instanceof Element ? event.target.closest('button,a') : null;
  if (!element || element.hasAttribute('disabled') || element.getAttribute('aria-disabled') === 'true') return;
  try {
    const Audio = window.AudioContext || (window as any).webkitAudioContext;
    if (!Audio) return;
    context ??= new Audio();
    const audio = context!;
    if (audio.state === 'suspended') void audio.resume().catch(() => {});
    const oscillator = audio.createOscillator(), gain = audio.createGain();
    oscillator.connect(gain); gain.connect(audio.destination);
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(620, audio.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(920, audio.currentTime + .09);
    gain.gain.setValueAtTime(.055, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .13);
    oscillator.start(); oscillator.stop(audio.currentTime + .14);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  } catch { /* Sound availability must never block selection or navigation. */ }
}
