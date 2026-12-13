'use client';
import type { MouseEvent } from 'react';
import { audioEngine } from '@/lib/audio/engine';
/** Short UI sound for an enabled selection-screen control, on the shared engine. */
export function selectionFeedback(event: MouseEvent<HTMLElement>) {
  const element = event.target instanceof Element ? event.target.closest('button,a') : null;
  if (!element || element.hasAttribute('disabled') || element.getAttribute('aria-disabled') === 'true') return;
  audioEngine.playSfx('click');
}
