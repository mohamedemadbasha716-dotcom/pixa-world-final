'use client';

import { englishLettersGuide, lineFor } from './script';
import { isGuideAudioUnlocked, speakChildName, speakGuideLine, unlockGuideAudio } from './speaker';

/**
 * Leo greets the child on the map, once per arrival, and then stays quiet: the
 * greeting is the child's first contact with the guide, and the tap that opens
 * the lesson keeps the same audio element unlocked, so the lesson starts
 * talking without anyone poking the screen.
 *
 * A page that has not been touched yet cannot play sound. When that happens the
 * greeting waits for the document's first activation (which also counts when
 * the tap happens inside the map's own frame) and then speaks.
 */

let greeted = false;

function waitForActivation(then: () => void) {
  const activation = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (!activation || activation.hasBeenActive) {
    then();
    return;
  }
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (activation.hasBeenActive) {
      window.clearInterval(timer);
      then();
      return;
    }
    if (tries > 120) window.clearInterval(timer);
  }, 500);
}

export function greetOnMap(name?: string) {
  if (typeof window === 'undefined' || greeted) return;
  greeted = true;
  const first = lineFor(englishLettersGuide, 'intro-a', { name });
  const second = lineFor(englishLettersGuide, 'map-intro-b', { name });
  const locale = englishLettersGuide.voiceLocale;

  const attempt = async (): Promise<boolean> => {
    if (!first) return true;
    unlockGuideAudio();
    const spoke = await speakGuideLine(first, locale);
    if (spoke !== 'played') return false;
    if (name) await speakChildName(name, locale);
    if (second) await speakGuideLine(second, locale);
    return true;
  };

  void attempt().then((ok) => {
    if (ok) return;
    waitForActivation(() => {
      if (isGuideAudioUnlocked()) return;
      void attempt();
    });
  });
}
