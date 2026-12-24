# The browser suite: what it is and what it actually says

## FIRST THING TO RUN WHEN THERE IS A REAL ENVIRONMENT (owner's instruction, 23 Dec)

A stranger's path through the entry page is still UNPROVEN. Measured locally: no cookies, no
storage, `/english-entry` stays on `/english-entry` showing «بنفتح رحلتك...» and never leaves, and no
`practice=1` link exists anywhere on the page. So the owner preview is not reachable by a stranger,
which is the part that matters - but a page that sits on "opening your journey" and never finishes is
indistinguishable, from the outside, from a hang. That has to be watched against a host with real
Supabase before anyone calls the entry page tested. It goes above everything else on this list.

Written 23 Dec, in the window where picture generation was exhausted. Every line below comes from a
real run of `npm run qa` against a locally started `next dev`, not from reading the scripts.

## The wiring already exists, and it is already in CI

- `npm run qa` (scripts/qa.mjs) starts the app on port 3114, runs every script in `qa/` and
  `qa/coverage/` that imports playwright, one at a time, with a per-script timeout, and prints a
  summary. Exit code 1 if anything fails that is not recorded in `qa/known-failures.json`.
- `.github/workflows/ci.yml` runs it: `npm run qa` on line 61, after typecheck (line 23) and build
  (line 39), with `npx playwright install --with-deps chromium` before it.
- So the sixteen scripts are not unwired. The command exists, CI calls it, and the gate is
  typecheck + build + the suite.

## What it discovers: 22 scripts, not 16

`npm run qa -- --list` lists 22. Six of them are probes and audits rather than tests (probe,
probe2, probe3, shots, speed, peek, drive-lesson, savefail, audit-iframe, fam-audit), which is why
the count differs from the sixteen named earlier.

## What a run says, script by script

Measured against a local `next dev` on 127.0.0.1:3114, 23 Dec.

| Script | Status | Time | Checks |
|---|---|---|---|
| qa/coverage/signout.test.mts | PASS | 2s | - |
| qa/english-station.test.mts | PASS | 23s | 6 passed |
| qa/readiness.test.mts | PASS | 20s | 2 passed |
| qa/peek.mts | PASS | 14s | probe, prints the entry page text |
| qa/probe.mts | PASS | 20s | probe, prints stage geometry |
| qa/probe2.mts | PASS | 20s | probe |
| qa/probe3.mts | PASS | 18s | probe |
| qa/coverage/journey.test.mts | KNOWN-FAIL | 20s | 7 passed, 1 failed |
| qa/coverage/lesson-full.test.mts | KNOWN-FAIL | 44s | 0 passed, 1 failed |
| qa/iframe-hello-full.test.mts | KNOWN-FAIL | 2s | needs current iframe markup |
| qa/iframe-member.test.mts | KNOWN-FAIL | 2s | needs current member UI |
| qa/numbers-actual-handoff.test.mts | KNOWN-FAIL | 33s | needs current iframe markup |
| qa/login-next.test.mts | SKIP | 1s | needs QA_EMAIL and QA_PASSWORD |
| qa/entry.test.mts | FAIL | 40s | 8 passed, 4 failed |
| qa/empty.mts | FAIL | 25s | - |
| qa/locked.mts | FAIL | 29s | - |
| qa/savefail.mts | FAIL | 27s | - |
| qa/audit-iframe.mts | FAIL | 3s | audit, asserts nothing, exits non-zero |
| qa/fam-audit.mts | FAIL | 2s | audit, asserts nothing, exits non-zero |
| qa/shots.mts | FAIL | 41s | screenshot audit; needs more than the 45s given here |
| qa/speed.mts | not measured | - | did not finish inside this window |
| qa/drive-lesson.mts | not measured | - | did not finish inside this window |

"Not measured" is not a pass and not a failure. Those two need a longer window than the one this run
had; `npm run qa` with its default 240s per script is the way to get them.

## The honest answer to the question that matters

Does the gate prove a lesson runs? Not yet, and the reason is credentials, not code.

- `qa/coverage/lesson-full.test.mts` is the script that plays a whole lesson start to finish. It
  cannot pass in CI because there is no signed-in member: `adventure_access_allowed` requires
  `auth.users.email_confirmed_at`, and a self-created account is unconfirmed.
- `qa/login-next.test.mts` skips for the same reason.
- `qa/coverage/journey.test.mts` gets further (7 of 8 checks pass) and records two real product
  defects: a mid-lesson refresh drops the child back to the map, and a signed-in visitor has no
  sign-out control anywhere on the site.

So the state is: the app is checked for compiling, building, and for the entry, readiness and
signout surfaces; it is not checked end to end for "a lesson opens and completes", because that
needs one confirmed QA account whose credentials live in CI secrets.

## What the four unexpected failures need before they can be called product defects

- `qa/entry.test.mts`: 4 of 12 checks fail, all around guest routing - "no session -> guest map,
  never the owner preview", "a guest on the entry page lands on the guest map". These read as real
  and are the most valuable single result in the run; they need a session to confirm against
  production.
- `qa/empty.mts`, `qa/locked.mts`, `qa/savefail.mts`: each prints a body that is a legitimate error
  or empty state ("اللغة دي مش جاهزة للمعاينة دلوقتي", "مش قادرين نفتح الدرس دلوقتي"), so either the
  script asserts a state the app no longer produces or it needs the server in a mode this run did
  not set. Not classified either way without a longer look.
- `qa/audit-iframe.mts`, `qa/fam-audit.mts`: audits. They take screenshots and assert nothing, so a
  non-zero exit is the script crashing, not the product failing. The runner already labels them.

## The eight unclassified results, classified

Measured tonight, with a real browser and no cookies at all.

1. **entry.test.mts - the security assertion is CLEAN; the routing assertion is a TEST defect.**
   A stranger with no cookies at all opened `/english-entry` and stayed on it, showing
   «بنفتح رحلتك...», with **zero** links to `practice=1`; opening `/` stayed on the landing page with
   zero `practice=1` links. So the thing the assertion exists to prevent - a visitor with no session
   landing on the owner preview - does not reproduce. What fails is the expectation that the entry
   page redirects to `/english-adventure?map=1`: here it parks on an unresolved "opening your
   journey" state. The script's own comment says a dev server with placeholder Supabase cannot
   report the owner flag honestly, so the redirect half cannot be settled locally. Classification:
   security half real and passing, redirect half needs a host with real Supabase, and the assertion
   should say that instead of asserting a URL it cannot produce locally.

2. **audit-iframe.mts, fam-audit.mts - NOT TESTS.** They take screenshots and assert nothing; the
   runner already labels them `audit`. A non-zero exit is the script crashing, not the product
   failing. They should be excluded from the gate's pass/fail and run only when someone wants
   screenshots.

3. **speed.mts, drive-lesson.mts - PROBES, not assertions, and slow.** Neither finished inside the
   window this run had (they drive long browser walks). They belong outside the gate for the same
   reason as the audits: they exist to print numbers for a human.

4. **empty.mts, locked.mts, savefail.mts - TEST defects until proved otherwise.** Each drives the app
   into a state that produces a legitimate message («اللغة دي مش جاهزة للمعاينة دلوقتي»,
   «مش قادرين نفتح الدرس دلوقتي», «إعادة الاتصال واسترجاع المرحلة») and then asserts something else.
   None of the three printed a wrong or unsafe screen; they printed honest error states. They need
   their assertions rewritten to the states the app now produces, which is a script job, not a
   product fix.

5. **journey.test.mts's two real defects stand and are product defects**, not test defects: a
   mid-lesson refresh drops the child back to the map, and a signed-in visitor has no sign-out
   control anywhere. Both need code, and both are the next piece of work.

6. **lesson-full.test.mts is blocked on a confirmed member**, not on code. The wall is
   `adventure_access_allowed` requiring `auth.users.email_confirmed_at`; a self-created local account
   cannot be confirmed without either a mail path or a bypass, and a bypass is the owner's decision,
   not mine.

### The rule this leaves

A gate must have two outcomes per script: pass, or fail. Anything that cannot fail - an audit, a
probe - is excluded by name in the runner rather than left to fail. Anything that needs a host with
real Supabase or a confirmed account is excluded by name too, and recorded here with what it needs,
so the light is red only when something is actually broken.

## The false green: a test that cannot run was counted as a pass

Audited every script in `qa/` and `qa/coverage/` for the pattern "prints a skip, then exits 0".

| Script | On skip | Was counted as |
|---|---|---|
| qa/coverage/signout.test.mts | printed `SKIP ...` then `process.exit(0)` | PASS in 2s - the false green |
| qa/login-next.test.mts | printed `SKIP ...` then `process.exit(2)` | SKIP - correct |
| qa/coverage/journey.test.mts | prints `SKIP signed-in journey needs QA_EMAIL and QA_PASSWORD` for the signed-in half, exits `fail?1:0` | PASS (7 passed, 1 failed) - the skip was invisible |
| qa/readiness.test.mts | prints `SKIP no locked station on this account map` for one sub-check | PASS - sub-check skip, visible only in the log |
| qa/coverage/lesson-full.test.mts | fails rather than skipping when credentials are absent | KNOWN-FAIL |

The fix, chosen and applied: the runner reads the marker, not just the exit code. `scripts/qa.mjs`
treats a script as SKIP when its output contains a line beginning `SKIP ` and it exits 0 or 2; a
non-zero exit that is not 2 still fails, so printing SKIP cannot hide a crash. A script that skips
some checks but runs others stays PASS and its line carries `[n check(s) skipped]`.

Why the runner rather than editing every script: one place to get it right, and a script written next
month gets the behaviour without knowing the rule. The convention at the source is still exit 2 -
`signout.test.mts` was changed from `exit(0)` to `exit(2)` so a direct run tells the same truth.

Verified after the change: `signout.test.mts` and `login-next.test.mts` both report SKIP and the run
still exits 0 - a test that cannot run is neither green nor red.

### Found while verifying, not yet acted on
`journey.test.mts` run anonymously fails one check that is not in its recorded-failure note: "a
visitor is offered a way into an account". Its known-failure text still describes the two signed-in
defects, which now live in the skipped half. Both need looking at together.

## The origin correction (23 Dec, after the run)

Every "environment failure" recorded above was one wrong origin. The runner started the dev server and
pointed every script at `http://127.0.0.1:3114`; at that origin the page returns its server HTML and
never hydrates - no React root on `<main>`, no page errors, no effects, no timers, no auth call. Same
build, same second:

- `http://127.0.0.1:3114/language-adventure/chinese`, 9s: hydrated FALSE, «بنتحقق من دخول حسابك...», no controls.
- `http://localhost:3114/language-adventure/chinese`, 9s: hydrated TRUE, «حفظ التقدم غير متاح حاليًا.» + «دخول المنصة».

The runner now uses `localhost`. The six `QA_REAL_SUPABASE` guards were removed: they were written on
the wrong diagnosis, and a false explanation committed to the repo is worse than a red.

**The eight-second watchdogs are a safety net, not a fix.** They were added because a screenshot of a
non-hydrating page looked exactly like a hang, and the evidence for the "blank screen forever" defect
was that artifact. A real backend that never answers would still hang that way, so the floor and the
retry stay - English world, italian, turkish, and a message flip on chinese, japanese and russian -
but they are recorded here as defensive measures and nothing observed has been proven fixed by them.

**Everything that was red before this correction is unknown, not fixed.** The first run that means
anything is the one after the origin fix.

## The curriculum check (23 Dec, after Grade 6 went missing)

Commit c138d06 rebuilt `teaching-data.ts` from a stale list and deleted 2,943 lines: all twelve Grade 6
item blocks and Grade 4 unit 12. Nothing failed. Those lessons still had their game stages, so
`lesson-data-check.mts` passed, the build passed, and the loss surfaced hours later as a wrong answer to
the owner instead of a red build.

`scripts/curriculum-check.mts` now runs in `npm run build`, before `next build`. It takes three sources -
the declared lesson list, the lessons the curriculum defines (parsed out of `curriculum.server.js`, which
is server-only and cannot be imported), and every id in `qa/curriculum-lock.json` - and requires each to
return items from the app's own `teachingItemsFor`. A unit that returns none fails, and so does a unit
that returns fewer items, words or pictures than the lock records. Run against the deleted tree it fails
with the thirteen unit ids; against the restored tree it passes.

Adding items passes. Removing one needs the lock updated on purpose:

    npx tsx scripts/curriculum-check.mts --write-lock

so the removal is named in the commit that makes it, and cannot arrive as a silent edit.

State after the restore: 72 graded units, 97 lessons, 1,477 items, 1,010 words, 598 pictures, twelve of
twelve units teaching in every grade.
