'use client';

import { englishLettersGuide, lineFor } from './script';
import { isGuideAudioUnlocked, speakGuideLine, unlockGuideAudio } from './speaker';

/**
 * Leo greets the child on the map, once per arrival, and then stays quiet.
 *
 * One line, in his own voice, end to end. The child's name is not spoken here:
 * we cannot say a name in Leo's voice, and a name in the device voice sounds
 * broken next to him. The greeting does not need it.
 *
 * A page that has not been touched yet cannot play sound. When that happens the
 * greeting waits for the document's first activation (which also counts when
 * the tap happens inside a frame) and then speaks.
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

export function greetOnMap() {
  if (typeof window === 'undefined' || greeted) return;
  greeted = true;
  const greeting = lineFor(englishLettersGuide, 'map-intro');
  if (!greeting) return;
  const locale = englishLettersGuide.voiceLocale;

  const attempt = async (): Promise<boolean> => {
    unlockGuideAudio();
    return (await speakGuideLine(greeting, locale)) === 'played';
  };

  void attempt().then((ok) => {
    if (ok) return;
    waitForActivation(() => {
      if (isGuideAudioUnlocked()) return;
      void attempt();
    });
  });
}
