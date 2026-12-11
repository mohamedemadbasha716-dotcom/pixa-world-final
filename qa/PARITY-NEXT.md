# Next parity check: word, sentence and activity stages

Not built. This is the shape, so it is quick when it is authorised.

## What the current check covers, and what it does not

scripts/stage-parity.mts compares the alphabet clients' own stage count per letter
with the plan's alpha stages, for lesson 1 of each language. That is the exact gap
that made F3: the Turkish client drew four stages per letter, the plan had three.

It says nothing about the other three families of stage the plan emits for every
lesson:

- `word:<i>:write`, `word:<i>:speech`, `word:<i>:use` - one triple per lesson item
- `sentence:speech` - one per lesson
- activity stages, ids from `activitiesFor(course, map, lesson)`, whose `kind` is the
  activity type (meaning, order, count, position, clock, pack, sequence, gallery,
  letter, paint, picture, review)

## Where the divergence can actually happen there

These stages are not generated twice the way the alphabet ones are. The lesson
runner receives the stage list from the server and the activity components receive
their task through props, so the plan is the only list. The failure modes that
remain are different, and a useful check has to aim at them:

1. **A kind with no renderer.** The plan emits a `kind` the client has no component
   for. The screen then shows nothing usable, and the learner is stuck with no error
   - the same dead end as F3, reached a different way.
2. **Order or count drift inside a lesson.** The client pages through the lesson by
   its own rank while the server grades by index. If those two ever disagree on
   length, the last stage cannot be answered.
3. **A lesson whose items and stages disagree.** `word:i` stages must run 0..items-1
   with no gap, and every lesson must have exactly one `sentence:speech`.

## The shape

One script, scripts/lesson-parity.mts, three passes, all failing loudly with the
language, lesson and first divergent index:

- **Pass A - static, every lesson of every language (175 plans).** Assert, per plan:
  `word:` indices are contiguous from 0, each with write/speech/use in order;
  exactly one `sentence:speech`; activity ids are unique; the last stage exists and
  is reachable. Cheap, no browser, no network.
- **Pass B - kinds against the client's renderer map.** Read the lesson runner and
  the activity registry source, collect the `kind` strings the client can render,
  and assert every `kind` in every plan is in that set. This is the one that catches
  a plan emitting a type the client never learned to draw.
- **Pass C - live, one lesson per language.** Against production with the QA member
  account: POST `{"action":"begin","language":X,"lessonId":Y}` and compare the
  response's `stageIds` to `planFor(X,Y).stages.map(s=>s.id)` element by element.
  Catches serialisation or version drift between the plan module and what the server
  actually hands the client. Needs the QA credentials, so it runs in CI only where
  those exist, and locally on demand.

A and B belong in the build gate next to the alphabet check. C belongs with the
browser QA job, since it needs a signed-in session.

## Deliberately not in it

No walking of lessons, no scoring assertions, no wording checks. Those are the
browser QA job's business, and mixing them in makes the gate slow enough that
someone turns it off.
