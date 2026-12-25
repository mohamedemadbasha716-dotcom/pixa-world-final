# Voice: how Leo speaks, and what is broken today

## The defect this file was opened for

`src/app/api/tts/route.ts` asks StreamElements for the Arabic guide voice (`Zeina`, and `Hans` for the
German line the site treats as its main voice). On 25 Dec 2026 that endpoint answered:

    {"statusCode":401,"error":"Unauthorized","message":"No API key was found"}

So no Arabic guide line can be produced by the product's own route. Every guide line without a
recorded file falls through to the device voice, which is the one thing the owner has said must never
ship: the same sentence sounds different on every phone and the character stops being one character.

This is older than the lesson redesign and it is not caused by it. It is recorded here so it is not
fixed quietly inside another change: either the provider gets a key, or the route is replaced.

## What exists

- 183 recorded English files (`audio/new/*.mp3`), used when a word or letter has a recording.
- 30 recorded English guide takes under `public/guide/en/letters` and `public/guide/en/numbers`.
  Nothing in the repo names the voice that made them; there is no generator script and no voice id.
- The device voice as the last fallback (`en-GB`, rate .8) - English only, and never a substitute for
  Arabic.

## What was decided

Leo's narration is generated with ElevenLabs: one voice, chosen for warm Egyptian Arabic, the same
voice for every line the character ever says. The 183 pronunciation files stay as they are - a
pronunciation in a different voice from the narrator is normal. The thirty English guide takes stay
for now; the gap being filled is Arabic.
