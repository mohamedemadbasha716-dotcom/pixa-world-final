'use client';
import { audioEngine } from '@/lib/audio/engine';
/** Reward coin sound for a correct answer, on the shared engine (one context, mute aware). */
export function playRewardCoinSound(){
  audioEngine.playSfx('correct');
}
