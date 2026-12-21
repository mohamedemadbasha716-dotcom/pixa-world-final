# Acceptance criteria per surface

A surface is done when every criterion under it holds, with evidence from a real
browser or a real request. Anything not yet holding is either in progress or not
built; there is no third state and no "looks fine".

Each criterion is written as a checkable statement. Where a script already covers it,
the script is named. Where nothing covers it, the line says so, and that gap is the
work.

Production is Vercel (`pixa-world.vercel.app`). Every criterion is judged there, not
in a local dev server, unless the line says otherwise.

## 1. Entry, account and session

- A first-time visitor reaches a world and can start a lesson without an account.
- The landing page reflects the live session: signed in shows حسابي and تسجيل خروج,
  signed out shows تسجيل دخول الأبطال. (`qa/coverage/journey.test.mts`)
- Sign up, sign in and sign out all complete without a page reload dead end.
- After sign out, no stored session key remains and the world returns to the
  no-saving trial. (`qa/coverage/signout.test.mts`)
- A visitor inside a world is offered an account once, not on every screen.
- The hero a child picks belongs to the account, not the device: the same child on a
  second device sees the same hero. (Not true today: stored in localStorage.)

## 2. Map and stations

- The map shows the child's own progress, and a locked station says why it is locked
  and which lesson unlocks it. (`qa/coverage/journey.test.mts`, `qa/locked.mts`)
- Re-entering a station resumes the stage the child stopped at, not the start.
- Completing a lesson marks it complete and unlocks the next station.
  (`qa/coverage/lesson-full.test.mts`, currently red: see below)
- An empty course response renders an empty map, not a crash.

## 3. Language adventure lesson (six languages)

- Lesson 1 of every language can be completed start to finish by a signed-in member,
  and the app's own completion response says `completed: true`.
- Every stage the client draws exists in the server plan, in the same order, and the
  reverse. (`scripts/stage-parity.mts` covers the alphabet stages; the word, sentence
  and activity stages are not covered yet)
- A wrong answer repeats the stage without advancing, and the retry counter rises.
- A speech stage can be skipped, and a skip advances without credit.
- A completed lesson restarts from the first stage on the next visit and says so;
  an unfinished one resumes.

## 4. English world

- The character map, letters, numbers and phonics screens each open and complete.
- The identity art and audio the child picks persist across a reload.
- A missing art or audio file degrades to a placeholder, not a broken image or a
  silent stall.

## 5. Persistence and resume

- Every answered stage is saved on the server before the next screen appears.
- A reload mid-lesson stays in the lesson, on the same stage.
- Progress survives a brand new browser session for a signed-in account.
- A save that fails is visible to the child, and the recovery control returns to the
  last saved stage. (F1, fixed 11 Dec: an out_of_sequence save now shows
  «إعادة الاتصال واسترجاع المرحلة» instead of a banner with no control. Proven on
  production by forcing the 409 with `FORCE409=1 node qa/walk.mjs`)

## 6. Mobile and speed

- Every path in sections 1 to 3 works at 390x844 with touch, in one run.
- Desktop at 1280x800 opens the map and a station's lesson.
- Time from navigation to a usable hero on a phone viewport is under 2.5s warm, and
  the number is recorded for every release. (14.1s cold, 4.7s warm at the last
  measurement)

## 7. Deploy and gate

- One production target: Vercel, tracking `main`. No second path can deploy the app.
- Typecheck, build and the browser suite run on every pull request.
- A failing check blocks the merge. (Needs a GitHub plan that enforces required checks
  on a private repository: see the report)
- The browser suite is honest: every script is either passing or listed in
  `qa/known-failures.json` with its cause, and a listed script that starts passing
  fails the gate.

## 8. What "done" means for a change

- The change passes the gate above.
- Its surface's criteria still hold, checked on production after the deploy.
- Any criterion it makes untrue is updated in this file in the same change, not
  afterwards.

## Parked after the reorder (not in this batch)

1. **An answer must not wait on the network.** Today a scored card submits to the
   server and advances only when the server answers. On a dropped request the
   child presses the right answer and nothing happens. The card should register
   the answer locally, advance at once, and sync the attempt afterwards.
2. **More than one game shape.** The player scores four shapes - choose, write,
   say, order - and Leo has recorded feedback for choice, listen, order, paint,
   body and numbers, but there is no listen or paint card in this player. A game
   that is always "choose from a list" will not feel like play. Build the listen
   and paint cards as their own pass.
3. **The block and closing games are built by a rule**, not written by hand: a
   choose card over the block's items at the end of every block of five, and the
   lesson's ordering card moved to the end as the scored close. Revisit if the
   curriculum wants real games written per lesson.
4. **A child must not need the service key.** Writing a practice attempt currently
   needs the service-role key, which means row-level security is not doing the job
   it exists to do, and the app cannot be run or tested anywhere the key does not
   live. A signed-in child must be able to write their own attempt with the public
   key, and no child action may require the service key.
