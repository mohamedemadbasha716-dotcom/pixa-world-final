# Product findings (measurement only, nothing changed)

## F1. out_of_sequence 409 is shown to the learner as a revision-conflict message

- Screen text: «المرحلة اتزامنت مع السيرفر. كمّل من المكان اللي وقفت عنده»
  (English: the stage synced with the server, continue from where you stopped)
- Request captured: POST /api/adventure/attempt
  {"action":"answer","attemptId":"9ee0cc0b-e09f-4725-a45c-38d32ad645a0","revision":12,"taskId":"alpha:3:use","answer":"çiçek"}
- Response captured: HTTP 409 {"error":"out_of_sequence","saved":false}
- Trigger in our run was the scripted walker submitting a task the server had not
  reached, so the trigger is harness-side. The wording is product-side: a real
  learner who lands on this error is told the stage synced with the server, which
  is not what happened, and is given no way to resync.
- Not changed. Held for the user's decision, to be raised by main with the other
  product findings.

## F2. Turkish letter stage accepts only the uppercase letter

- Stage: alphabet letter stage, letter pair shown on screen "H h" (both cases offered).
- Typed "h" (lowercase): the app shows «جاري حفظ التقدم...» (saving progress) and does not accept it.
- Typed "H" (uppercase): «⭐ أحسنت! +10» - accepted.
- Observed on the running lesson, Turkish lesson 1, letter H.
- A child who types the lowercase letter the screen also shows gets no progress and no explanation
  of why. Recorded, not changed, not raised to him yet.

## Open question O1. Scripted runs do not accumulate alphabet-stage saves (likely not a defect)

- Symptom: a 42 to 65 step walk of Chinese or Japanese produces exactly one call to
  /api/adventure/attempt per run, so the next run resumes near the same place and re-walks
  the same letters. Russian, French and Italian still reach the end screen.
- Code: src/lib/adventure/client.tsx:36 - verify() returns true without a request when the
  stage id is already behind the server's index (`prior >= 0 && prior < ref.current.index`).
  So the app deliberately skips re-saving stages the server already has. The one save per run
  is consistent with that, not with dropped or failed saves.
- Waiting for each save to settle did not change the count, so this is not walker speed.
- Read as: the app is behaving as designed; the walker is walking stage ids the server
  already counts, so it does not advance the server position. Next step is to drive the
  walk from the server's index (read `stage` and `index` from the attempt responses) instead
  of from the on-screen stage alone. Not a product defect until proven otherwise.

## Open question O2. Chinese and Japanese never show the end screen; the drill ends with no forward control

- At the last drill task the screen reads "7 / 7" with the neutral status «خد وقتك. تقدر ترجع للكلمات...».
- «النشاط التالي» (next activity) is disabled in that state. The only forward-looking control is
  «رجوع للكلمات وبدء المهمة من الأول» (back to the words and start the mission from the beginning),
  which restarts rather than continues.
- Clicking it, or the map-next control, returns to the same state; the .finished end screen that
  Russian, French and Italian reach never appears for these two.
- Not called a defect: it may be the "you already finished this lesson" view for an attempt that
  completed on an earlier pass. Telling the two apart needs a fresh account with no prior attempt.

## F3. Turkish lesson 1 cannot be completed: the client walks 4 stages per letter, the server plan has 3

- Client: src/app/language-adventure/turkish/TurkishAlphabet.tsx line 12
  `const stages=kana.flatMap((_,i)=>[0,1,2,3].map(phase=>...))` - four phases per letter
  (symbol, word, speech, use), plus a test stage every fifth letter.
- Server: src/lib/adventure/plan.ts, alphaStages(), line 15 - for Turkish only three stages are
  pushed per letter (symbol, word, speech). The fourth, alphabet-use, is gated to fr and it:
  `...(['fr','it'].includes(lang)?[{id:`alpha:${i}:use`,...}]:[])`.
- Every other language matches: ru and zh clients use 3 phases and their plans have 3; fr and it
  clients use 4 and their plans have 4; ja client uses 3 and its plan has 3. Turkish is the only
  mismatch.
- Effect: from the first letter onwards the client's stage ids run ahead of the server's index.
  verify() silently passes while an id sits behind the index, so it looks fine for a while, then
  the first save whose id is ahead comes back 409 {"error":"out_of_sequence"} and the screen shows
  «المرحلة اتزامنت مع السيرفر...». Observed on both QA accounts, at the letter H / I / Ğ stages,
  every run, with the lesson never reaching an end screen.
- Reproduced today on the current build, both accounts, with the request and response captured.
- Not changed, not raised to the user. Fix is either dropping the fourth phase in the Turkish
  client or adding it to the plan; that is a product decision, and the two options differ in what
  the child sees.
- Runtime proof: the client's own saves carry the extra stage. Member account attempt
  9ee0cc0b-e09f-4725-a45c-38d32ad645a0 submitted `taskId: alpha:11:use` at revision 46; lessons
  account attempt c58dbd7d-c540-47aa-85fa-402904078c3f submitted `taskId: alpha:7:use` at revision 3.
  Neither stage exists in the Turkish plan, so the server answers 409 out_of_sequence.

## Gate against this class of bug

- scripts/stage-parity.mts runs in the production build (`npm run build` = cf-art, then the parity
  check, then next build), so a client/server stage divergence cannot reach production. Verified in
  the Vercel build log for 5bddbb58: "STAGE PARITY OK fr:4x it:4x ru:3x zh:3x ja:3x tr:4x" followed
  by a successful compile. Run it by hand with `./node_modules/.bin/tsx scripts/stage-parity.mts`.
- CI job not added: the build-script gate covers it. A GitHub Actions job needs a token with
  `workflow` scope if he ever wants it in ci.yml as well.
